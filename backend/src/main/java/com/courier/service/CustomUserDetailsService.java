package com.courier.service;

import com.courier.model.Customer;
import com.courier.model.UserRole;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private AuthService authService;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        System.out.println("=== CustomUserDetailsService.loadUserByUsername ===");
        System.out.println("Loading user details for username: " + username);
        
        try {
            // Try to find customer by email first
            Customer customer = authService.getCustomerByEmail(username);
            
            if (customer == null) {
                // If email lookup fails, try to find by unique ID
                System.out.println("Customer not found by email, trying unique ID lookup...");
                customer = authService.getCustomerByUniqueId(username);
            }
            
            if (customer == null) {
                System.out.println("Customer not found for username: " + username);
                throw new UsernameNotFoundException("Customer not found with username: " + username);
            }
            
            System.out.println("Found customer: " + customer.getCustomerName());
            System.out.println("Customer role: " + customer.getRole());
            System.out.println("Customer email: " + customer.getEmail());
            System.out.println("Customer uniqueId: " + customer.getUniqueId());
            
            // For officers, use uniqueId as username since that's what's in the JWT subject
            // For customers, use email as username
            String userUsername = customer.getRole() == UserRole.OFFICER ? customer.getUniqueId() : customer.getEmail();
            
            return new User(
                userUsername,
                customer.getPassword(),
                Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + customer.getRole()))
            );
        } catch (Exception e) {
            System.out.println("Error loading user details: " + e.getMessage());
            e.printStackTrace();
            throw new UsernameNotFoundException("Error loading user details", e);
        }
    }
} 