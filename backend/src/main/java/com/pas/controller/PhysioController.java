package com.pas.controller;

import com.pas.model.Schedule;
import com.pas.model.User;
import com.pas.service.PhysioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/physios")
@RequiredArgsConstructor
public class PhysioController {

    private final PhysioService physioService;

    @GetMapping
    public ResponseEntity<List<User>> getAllPhysios() {
        return ResponseEntity.ok(physioService.getAllPhysios());
    }

    @GetMapping("/{id}/schedule")
    public ResponseEntity<List<Schedule>> getSchedule(@PathVariable Long id) {
        return ResponseEntity.ok(physioService.getSchedule(id));
    }

    @PostMapping("/schedule")
    public ResponseEntity<Schedule> updateSchedule(@RequestBody Schedule schedule) {
        return ResponseEntity.ok(physioService.updateSchedule(schedule));
    }
}
