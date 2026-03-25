package com.example.employee_performance_analyzer.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.employee_performance_analyzer.entity.Task;
import com.example.employee_performance_analyzer.repository.TaskRepository;

@Service
public class PerformanceService {

    @Autowired
    private TaskRepository taskRepository;

    public int calculateEmployeeScore(Long employeeId) {

        List<Task> completedTasks =
                taskRepository.findByEmployeeIdAndStatus(employeeId, "COMPLETED");

        int score = 0;

        for (Task task : completedTasks) {
            score += task.getDifficulty();
        }

        return score;
    }
}