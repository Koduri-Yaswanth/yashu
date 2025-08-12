package com.courier.controller;

import com.courier.dto.BookingRequest;
import com.courier.dto.BookingResponse;
import com.courier.dto.BookingPage;
import com.courier.model.Booking;
import com.courier.model.Customer;
import com.courier.model.ParcelStatus;
import com.courier.service.AuthService;
import com.courier.service.BookingService;
import com.courier.util.CostCalculator;
import com.courier.util.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:4200")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<BookingResponse> createBooking(@Valid @RequestBody BookingRequest request,
                                                       @RequestHeader("Authorization") String token) {
        try {
            String email = jwtUtil.extractEmail(token.replace("Bearer ", ""));
            String role = jwtUtil.extractRole(token.replace("Bearer ", ""));
            Long userId = jwtUtil.extractUserId(token.replace("Bearer ", ""));
            
            if (!"CUSTOMER".equals(role)) {
                return ResponseEntity.badRequest()
                    .body(new BookingResponse(false, "Only customers can create bookings", null));
            }
            
            Customer customer = authService.getCustomerByEmail(email);
            if (customer == null) {
                customer = authService.getCustomerByEmail(email);
            }
            
            if (customer == null) {
                return ResponseEntity.badRequest()
                    .body(new BookingResponse(false, "Customer not found", null));
            }

            double serviceCost = CostCalculator.calculateServiceCost(
                request.getParcelWeightInGram(),
                request.getParcelDeliveryType(),
                request.getParcelPackingPreference(),
                false
            );

            Booking booking = new Booking();
            booking.setCustomer(customer);
            booking.setReceiverName(request.getReceiverName());
            booking.setReceiverAddress(request.getReceiverAddress());
            booking.setReceiverMobile(request.getReceiverMobile());
            booking.setParcelWeightInGram(request.getParcelWeightInGram());
            booking.setParcelContentsDescription(request.getParcelContentsDescription());
            booking.setParcelDeliveryType(request.getParcelDeliveryType());
            booking.setParcelPackingPreference(request.getParcelPackingPreference());
            booking.setParcelPickupTime(request.getParcelPickupTime());
            booking.setParcelDropoffTime(request.getParcelDropoffTime());
            booking.setParcelServiceCost(BigDecimal.valueOf(serviceCost));
            booking.setParcelPaymentTime(LocalDateTime.now());
            booking.setParcelStatus(ParcelStatus.BOOKED);
            


            System.out.println("Booking object created, saving...");
            Booking savedBooking = bookingService.createBooking(booking);
            System.out.println("Booking saved successfully with ID: " + savedBooking.getBookingId());
            
            BookingResponse response = new BookingResponse(
                true,
                "Booking created successfully",
                savedBooking
            );
            
            System.out.println("=== Booking Request Completed Successfully ===");
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            System.out.println("=== Booking Request Failed ===");
            System.out.println("Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(new BookingResponse(false, "Booking failed: " + e.getMessage(), null));
        }
    }

    @PostMapping("/officer")
    public ResponseEntity<BookingResponse> createOfficerBooking(@Valid @RequestBody BookingRequest request,
                                                              @RequestHeader("Authorization") String token) {
        try {
            System.out.println("=== Officer Booking Request Debug ===");
            
            String uniqueId = jwtUtil.extractEmail(token.replace("Bearer ", ""));
            String role = jwtUtil.extractRole(token.replace("Bearer ", ""));
            Long userId = jwtUtil.extractUserId(token.replace("Bearer ", ""));
            
            System.out.println("Extracted uniqueId from token: " + uniqueId);
            System.out.println("Extracted role from token: " + role);
            System.out.println("Extracted user ID from token: " + userId);
            
            if (!"OFFICER".equals(role)) {
                System.out.println("Access denied - token contains role: " + role + ", expected: OFFICER");
                return ResponseEntity.badRequest()
                    .body(new BookingResponse(false, "Only officers can create officer bookings", null));
            }
            
            System.out.println("Role validation passed - proceeding with officer lookup");
            
            Customer officer = authService.getCustomerByUniqueId(uniqueId);
            System.out.println("Officer lookup by uniqueId '" + uniqueId + "': " + (officer != null ? "FOUND" : "NOT FOUND"));
            
            if (officer == null) {
                System.out.println("Trying to find officer by email as fallback...");
                officer = authService.getCustomerByEmail(uniqueId);
                System.out.println("Officer lookup by email '" + uniqueId + "': " + (officer != null ? "FOUND" : "NOT FOUND"));
            }
            
            if (officer == null) {
                System.out.println("Officer not found for uniqueId: " + uniqueId);
                return ResponseEntity.badRequest()
                    .body(new BookingResponse(false, "Officer not found", null));
            }
            
            System.out.println("Found officer: " + officer.getCustomerName() + " (ID: " + officer.getId() + ", Email: " + officer.getEmail() + ", Role: " + officer.getRole() + ")");

            double serviceCost = CostCalculator.calculateServiceCost(
                request.getParcelWeightInGram(),
                request.getParcelDeliveryType(),
                request.getParcelPackingPreference(),
                true
            );

            Booking booking = new Booking();
            booking.setCustomer(officer);
            booking.setReceiverName(request.getReceiverName());
            booking.setReceiverAddress(request.getReceiverAddress());
            booking.setReceiverMobile(request.getReceiverMobile());
            booking.setParcelWeightInGram(request.getParcelWeightInGram());
            booking.setParcelContentsDescription(request.getParcelContentsDescription());
            booking.setParcelDeliveryType(request.getParcelDeliveryType());
            booking.setParcelPackingPreference(request.getParcelPackingPreference());
            booking.setParcelPickupTime(request.getParcelPickupTime());
            booking.setParcelDropoffTime(request.getParcelDropoffTime());
            booking.setParcelServiceCost(BigDecimal.valueOf(serviceCost));
            booking.setParcelStatus(ParcelStatus.BOOKED);
            
            String bookingId = "BK" + System.currentTimeMillis();
            booking.setBookingId(bookingId);
            
            Booking savedBooking = bookingService.createBooking(booking);
            
            if (savedBooking != null) {
                return ResponseEntity.ok(new BookingResponse(true, "Booking created successfully", savedBooking));
            } else {
                return ResponseEntity.status(500)
                    .body(new BookingResponse(false, "Failed to create booking", null));
            }
            
        } catch (Exception e) {
            return ResponseEntity.status(500)
                .body(new BookingResponse(false, "Failed to create booking: " + e.getMessage(), null));
        }
    }

    @GetMapping("/officer")
    public ResponseEntity<BookingPage> getOfficerBookings(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            BookingPage bookings = bookingService.getAllBookingsPaginated(page, size);
            return ResponseEntity.ok(bookings);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/list-all")
    public ResponseEntity<String> listAllBookings() {
        try {
            List<Booking> allBookings = bookingService.getAllBookings();
            
            StringBuilder result = new StringBuilder();
            result.append("Total bookings: ").append(allBookings.size()).append("\n");
            
            for (Booking booking : allBookings) {
                result.append("Booking ID: ").append(booking.getBookingId())
                      .append(", Customer: ").append(booking.getCustomer() != null ? booking.getCustomer().getCustomerName() : "null")
                      .append(", Status: ").append(booking.getParcelStatus())
                      .append("\n");
            }
            
            return ResponseEntity.ok(result.toString());
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/status-distribution")
    public ResponseEntity<String> getStatusDistribution() {
        try {
            System.out.println("=== Checking Booking Status Distribution ===");
            
            List<Booking> allBookings = bookingService.getAllBookings();
            Map<String, Integer> statusCount = new HashMap<>();
            
            for (Booking booking : allBookings) {
                String status = booking.getParcelStatus().toString();
                statusCount.put(status, statusCount.getOrDefault(status, 0) + 1);
            }
            
            StringBuilder result = new StringBuilder();
            result.append("=== Booking Status Distribution ===\n");
            result.append("Total Bookings: ").append(allBookings.size()).append("\n\n");
            
            for (Map.Entry<String, Integer> entry : statusCount.entrySet()) {
                result.append(entry.getKey()).append(": ").append(entry.getValue()).append(" bookings\n");
            }
            
            System.out.println(result.toString());
            return ResponseEntity.ok(result.toString());
            
        } catch (Exception e) {
            String errorMsg = "Failed to get status distribution: " + e.getMessage();
            System.out.println(errorMsg);
            e.printStackTrace();
            return ResponseEntity.status(500).body(errorMsg);
        }
    }

    @PostMapping("/migrate-statuses")
    public ResponseEntity<String> migrateBookingStatuses() {
        try {
            System.out.println("=== Starting Booking Status Migration ===");
            
            List<Booking> allBookings = bookingService.getAllBookings();
            int updatedCount = 0;
            
            for (Booking booking : allBookings) {
                if ("NEW".equals(booking.getParcelStatus().toString())) {
                    System.out.println("Updating booking " + booking.getBookingId() + " from NEW to BOOKED");
                    booking.setParcelStatus(ParcelStatus.BOOKED);
                    bookingService.updateBooking(booking);
                    updatedCount++;
                }
            }
            
            String result = "Migration completed successfully. Updated " + updatedCount + " bookings from NEW to BOOKED status.";
            System.out.println(result);
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            String errorMsg = "Migration failed: " + e.getMessage();
            System.out.println(errorMsg);
            e.printStackTrace();
            return ResponseEntity.status(500).body(errorMsg);
        }
    }
    
    @GetMapping("/debug/officers")
    public ResponseEntity<Map<String, Object>> debugOfficers() {
        try {
            System.out.println("=== Debug Officers Request ===");
            Map<String, Object> response = new HashMap<>();
            
            List<Customer> officers = authService.getAllOfficers();
            System.out.println("Found " + officers.size() + " officers in database");
            
            List<Map<String, Object>> officerDetails = new ArrayList<>();
            for (Customer officer : officers) {
                Map<String, Object> details = new HashMap<>();
                details.put("id", officer.getId());
                details.put("name", officer.getCustomerName());
                details.put("email", officer.getEmail());
                details.put("uniqueId", officer.getUniqueId());
                details.put("role", officer.getRole());
                officerDetails.add(details);
                System.out.println("Officer: " + officer.getCustomerName() + " (ID: " + officer.getId() + ", Email: " + officer.getEmail() + ", UniqueID: " + officer.getUniqueId() + ")");
            }
            
            response.put("message", "Officer debug info retrieved successfully");
            response.put("officerCount", officers.size());
            response.put("officers", officerDetails);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.out.println("Error in debug officers: " + e.getMessage());
            e.printStackTrace();
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Failed to retrieve officer debug info: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

} 