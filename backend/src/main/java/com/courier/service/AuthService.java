package com.courier.service;

import com.courier.dto.AuthResponse;
import com.courier.dto.LoginRequest;
import com.courier.dto.RegisterRequest;
import com.courier.dto.PasswordChangeRequest;
import com.courier.dto.PasswordChangeResponse;
import com.courier.model.Customer;
import com.courier.model.UserRole;
import com.courier.repository.CustomerRepository;
import com.courier.util.JwtUtil;
import com.courier.util.PasswordUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.List;
import java.util.stream.Collectors;
import jakarta.persistence.PrePersist;
import java.time.LocalDateTime;

@Service
public class AuthService {
    
    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private PasswordUtil passwordUtil;
    
    public AuthResponse register(RegisterRequest request) {
        try {
            // Check if email already exists
            if (customerRepository.findByEmail(request.getEmail()).isPresent()) {
                return new AuthResponse(false, "Email already registered", null, null, null, null, null, null, null, null, null);
            }
            
            // Create new customer
            Customer customer = new Customer();
            
            // Set customer properties
            customer.setCustomerName(request.getCustomerName());
            customer.setEmail(request.getEmail());
            customer.setCountryCode(request.getCountryCode());
            customer.setMobileNumber(request.getMobileNumber());
            customer.setAddress(request.getAddress());
            String hashedPassword = passwordUtil.encode(request.getPassword());
            customer.setPassword(hashedPassword);
            customer.setRole(UserRole.valueOf(request.getRole()));
            customer.setGetUpdatesVia(request.getGetUpdatesVia());
            
            // Generate unique ID
            String prefix = UserRole.valueOf(request.getRole()) == UserRole.CUSTOMER ? "CUST" : "OFF";
            String timestamp = String.valueOf(System.currentTimeMillis()).substring(8);
            String randomSuffix = String.valueOf((int)(Math.random() * 1000));
            String uniqueId = prefix + timestamp + randomSuffix;
            customer.setUniqueId(uniqueId);
            
            // Save customer
            Customer savedCustomer = customerRepository.save(customer);
            
            // Generate JWT token
            String token = jwtUtil.generateToken(savedCustomer.getEmail(), savedCustomer.getId(), savedCustomer.getRole());
            
            return new AuthResponse(
                true, 
                "Registration successful for: " + savedCustomer.getCustomerName(), 
                token, 
                savedCustomer.getId(), 
                savedCustomer.getCustomerName(), 
                savedCustomer.getEmail(), 
                savedCustomer.getCountryCode(), 
                savedCustomer.getMobileNumber(), 
                savedCustomer.getAddress(), 
                savedCustomer.getRole().toString(),
                savedCustomer.getUniqueId(),
                savedCustomer.getGetUpdatesVia()
            );
            
        } catch (Exception e) {
            return new AuthResponse(false, "Registration failed: " + e.getMessage(), null, null, null, null, null, null, null, null, null);
        }
    }
    
    public AuthResponse login(LoginRequest request) {
        // Try to find customer by unique ID only
        System.out.println("=== Customer Login Debug ===");
        System.out.println("Request email field value: " + request.getEmail());
        System.out.println("Searching for uniqueId: " + request.getEmail());
        
        Optional<Customer> customerOpt = customerRepository.findByUniqueId(request.getEmail());
        
        if (customerOpt.isEmpty()) {
            System.out.println("No customer found with uniqueId: " + request.getEmail());
            return new AuthResponse(false, "Invalid Customer ID or password", null, null, null, null, null, null, null, null, null);
        }
        
        Customer customer = customerOpt.get();
        System.out.println("Found customer: " + customer.getCustomerName() + " with role: " + customer.getRole());
        
        // Check if user is a customer (not an officer)
        if (customer.getRole() != UserRole.CUSTOMER) {
            System.out.println("Access denied - user is not a customer. Role: " + customer.getRole());
            return new AuthResponse(
                false, 
                "Access denied. Customer login required. Please use officer login for officer accounts.", 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null,
                null
            );
        }
        
        System.out.println("User is confirmed as customer. Checking password...");
        
        // Check password
        boolean passwordMatches = passwordUtil.matches(request.getPassword(), customer.getPassword());
        
        if (!passwordMatches) {
            System.out.println("Password does not match for customer: " + customer.getCustomerName());
            return new AuthResponse(false, "Invalid Customer ID or password", null, null, null, null, null, null, null, null, null);
        }
        
        System.out.println("Password matches. Generating token for customer: " + customer.getCustomerName());
        
        // Generate token
        String token = jwtUtil.generateToken(customer.getEmail(), customer.getId(), customer.getRole());
        
        return new AuthResponse(
            true, 
            "Login successful", 
            token, 
            customer.getId(), 
            customer.getCustomerName(), 
            customer.getEmail(), 
            customer.getCountryCode(), 
            customer.getMobileNumber(), 
            customer.getAddress(), 
            customer.getRole().toString(),
            customer.getUniqueId(),
            customer.getGetUpdatesVia()
        );
    }
    
    public AuthResponse officerLogin(LoginRequest request) {
        // Debug: Show all customers in database
        debugAllCustomers();
        
        // Try to find customer by unique ID only
        System.out.println("=== Officer Login Debug ===");
        System.out.println("Request email field value: " + request.getEmail());
        System.out.println("Searching for uniqueId: " + request.getEmail());
        
        Optional<Customer> customerOpt = customerRepository.findByUniqueId(request.getEmail());
        
        if (customerOpt.isEmpty()) {
            System.out.println("No customer found with uniqueId: " + request.getEmail());
            return new AuthResponse(
                false, 
                "Invalid Officer ID or password", 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null,
                null
            );
        }
        
        Customer customer = customerOpt.get();
        System.out.println("Found customer: " + customer.getCustomerName() + " with role: " + customer.getRole());
        
        // Check if user is an officer
        if (customer.getRole() != UserRole.OFFICER) {
            System.out.println("Access denied - user is not an officer. Role: " + customer.getRole());
            return new AuthResponse(
                false, 
                "Access denied. Officer privileges required", 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null,
                null
            );
        }
        
        System.out.println("User is confirmed as officer. Checking password...");
        
        // Check password
        boolean passwordMatches = passwordUtil.matches(request.getPassword(), customer.getPassword());
        
        if (!passwordMatches) {
            System.out.println("Password does not match for officer: " + customer.getCustomerName());
            return new AuthResponse(
                false, 
                "Invalid Officer ID or password", 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null, 
                null,
                null
            );
        }
        
        System.out.println("Password matches. Generating token for officer: " + customer.getCustomerName());
        
        // Generate token with uniqueId for officers (since they login with uniqueId)
        String token = jwtUtil.generateToken(customer.getUniqueId(), customer.getId(), customer.getRole());
        
        return new AuthResponse(
            true, 
            "Login successful", 
            token, 
            customer.getId(), 
            customer.getCustomerName(), 
            customer.getEmail(), 
            customer.getCountryCode(), 
            customer.getMobileNumber(), 
            customer.getAddress(), 
            customer.getRole().toString(),
            customer.getUniqueId(),
            customer.getGetUpdatesVia()
        );
    }
    
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id).orElse(null);
    }
    
    public Customer getCustomerByEmail(String email) {
        return customerRepository.findByEmail(email).orElse(null);
    }
    
    public Customer getCustomerByUniqueId(String uniqueId) {
        return customerRepository.findByUniqueId(uniqueId).orElse(null);
    }
    
    public List<Customer> getAllOfficers() {
        return customerRepository.findAll().stream()
            .filter(customer -> customer.getRole() == UserRole.OFFICER)
            .collect(Collectors.toList());
    }
    
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }
    
    public void debugAllCustomers() {
        System.out.println("=== Database Debug - All Customers ===");
        List<Customer> allCustomers = customerRepository.findAll();
        if (allCustomers.isEmpty()) {
            System.out.println("No customers found in database");
        } else {
            System.out.println("Total customers in database: " + allCustomers.size());
            allCustomers.forEach(customer -> {
                System.out.println("ID: " + customer.getId() + 
                                 ", Name: " + customer.getCustomerName() + 
                                 ", Email: " + customer.getEmail() + 
                                 ", UniqueId: " + customer.getUniqueId() + 
                                 ", Role: " + customer.getRole());
            });
        }
        System.out.println("=== End Database Debug ===");
    }

    public PasswordChangeResponse changePassword(Long userId, PasswordChangeRequest request) {
        try {
            System.out.println("=== Password Change Service Debug ===");
            System.out.println("Changing password for user ID: " + userId);
            System.out.println("Current password provided: " + (request.getCurrentPassword() != null ? "YES" : "NO"));
            System.out.println("New password provided: " + (request.getNewPassword() != null ? "YES" : "NO"));
            System.out.println("Confirm password provided: " + (request.getConfirmPassword() != null ? "YES" : "NO"));
            
            // Get the customer
            Customer customer = customerRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("Customer not found"));
            
            System.out.println("Found customer: " + customer.getCustomerName());
            System.out.println("Customer email: " + customer.getEmail());
            System.out.println("Customer current password hash: " + customer.getPassword().substring(0, Math.min(customer.getPassword().length(), 20)) + "...");
            
            // Verify current password
            boolean passwordMatches = passwordUtil.matches(request.getCurrentPassword(), customer.getPassword());
            System.out.println("Current password verification: " + (passwordMatches ? "SUCCESS" : "FAILED"));
            
            if (!passwordMatches) {
                System.out.println("Current password verification failed");
                return new PasswordChangeResponse(false, "Current password is incorrect");
            }
            
            // Check if new password matches confirm password
            if (!request.getNewPassword().equals(request.getConfirmPassword())) {
                System.out.println("Password confirmation mismatch");
                return new PasswordChangeResponse(false, "New password and confirm password do not match");
            }
            
            // Hash the new password
            String hashedPassword = passwordUtil.encode(request.getNewPassword());
            System.out.println("New password hashed successfully");
            System.out.println("New password hash: " + hashedPassword.substring(0, Math.min(hashedPassword.length(), 20)) + "...");
            
            // Update the password
            customer.setPassword(hashedPassword);
            customerRepository.save(customer);
            
            System.out.println("Password updated successfully in database");
            return new PasswordChangeResponse(true, "Password updated successfully");
            
        } catch (Exception e) {
            System.err.println("Error changing password: " + e.getMessage());
            e.printStackTrace();
            return new PasswordChangeResponse(false, "Failed to update password: " + e.getMessage());
        }
    }
} 