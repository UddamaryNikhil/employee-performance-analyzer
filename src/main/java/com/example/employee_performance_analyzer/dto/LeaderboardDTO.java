package com.example.employee_performance_analyzer.dto;

public class LeaderboardDTO {

    private String employeeName;
    private Long score;

    public LeaderboardDTO(String employeeName, Long score) {
        this.employeeName = employeeName;
        this.score = score;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public Long getScore() {
        return score;
    }
}