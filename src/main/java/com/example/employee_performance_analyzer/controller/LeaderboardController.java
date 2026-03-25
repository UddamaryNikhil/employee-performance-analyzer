package com.example.employee_performance_analyzer.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.employee_performance_analyzer.dto.LeaderboardDTO;
import com.example.employee_performance_analyzer.service.TaskService;

@RestController
@RequestMapping("/leaderboard")
public class LeaderboardController {

    private final TaskService taskService;

    public LeaderboardController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping
    public List<LeaderboardDTO> getLeaderboard() {
        return taskService.getLeaderboard();
    }
}