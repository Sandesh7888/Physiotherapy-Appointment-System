package com.pas.controller;

import com.pas.dto.BookingRequest;
import com.pas.model.Appointment;
import com.pas.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping("/book")
    public ResponseEntity<Appointment> book(@RequestBody BookingRequest request) {
        return ResponseEntity.ok(appointmentService.bookAppointment(
                request.getPatientId(),
                request.getPhysioId(),
                request.getAppointmentTime(),
                request.getPaymentId()));
    }

    @GetMapping("/patient/{id}")
    public ResponseEntity<List<Appointment>> getPatientAppointments(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.getPatientAppointments(id));
    }

    @GetMapping("/physio/{id}")
    public ResponseEntity<List<Appointment>> getPhysioAppointments(
            @PathVariable Long id,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime end) {
        return ResponseEntity.ok(appointmentService.getPhysioDailyAppointments(id, start, end));
    }
}
