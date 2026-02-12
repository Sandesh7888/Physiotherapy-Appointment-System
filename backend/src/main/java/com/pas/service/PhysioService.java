package com.pas.service;

import com.pas.model.Role;
import com.pas.model.Schedule;
import com.pas.model.User;
import com.pas.repository.ScheduleRepository;
import com.pas.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PhysioService {

    private final UserRepository userRepository;
    private final ScheduleRepository scheduleRepository;

    public List<User> getAllPhysios() {
        return userRepository.findByRole(Role.PHYSIO);
    }

    public List<Schedule> getSchedule(Long physioId) {
        User physio = userRepository.findById(physioId).orElseThrow();
        return scheduleRepository.findByPhysio(physio);
    }

    public Schedule updateSchedule(Schedule schedule) {
        return scheduleRepository.save(schedule);
    }
}
