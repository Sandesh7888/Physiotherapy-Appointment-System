package com.pas.repository;

import com.pas.model.Appointment;
import com.pas.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatient(User patient);

    List<Appointment> findByPhysioAndAppointmentTimeBetween(User physio, LocalDateTime start, LocalDateTime end);
}
