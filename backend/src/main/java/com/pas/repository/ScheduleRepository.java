package com.pas.repository;

import com.pas.model.Schedule;
import com.pas.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    List<Schedule> findByPhysio(User physio);
}
