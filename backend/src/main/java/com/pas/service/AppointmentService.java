package com.pas.service;

import com.pas.model.Appointment;
import com.pas.model.User;
import com.pas.repository.AppointmentRepository;
import com.pas.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    public Appointment bookAppointment(Long patientId, Long physioId, LocalDateTime time, String paymentId) {
        User patient = userRepository.findById(patientId).orElseThrow();
        User physio = userRepository.findById(physioId).orElseThrow();

        Appointment appointment = Appointment.builder()
                .patient(patient)
                .physio(physio)
                .appointmentTime(time)
                .status(Appointment.AppointmentStatus.BOOKED)
                .paymentId(paymentId)
                .build();

        return appointmentRepository.save(appointment);
    }

    public List<Appointment> getPatientAppointments(Long patientId) {
        User patient = userRepository.findById(patientId).orElseThrow();
        return appointmentRepository.findByPatient(patient);
    }

    public List<Appointment> getPhysioDailyAppointments(Long physioId, LocalDateTime start, LocalDateTime end) {
        User physio = userRepository.findById(physioId).orElseThrow();
        return appointmentRepository.findByPhysioAndAppointmentTimeBetween(physio, start, end);
    }
}
