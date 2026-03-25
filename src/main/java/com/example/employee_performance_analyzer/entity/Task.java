package com.example.employee_performance_analyzer.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String description;

    private int difficulty;

    private String status;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;

    public Task() {}

    public Task(String title, String description, int difficulty, String status, Employee employee) {
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.status = status;
        this.employee = employee;
    }

    public Long getId() { return id; }

    public String getTitle() { return title; }

    public String getDescription() { return description; }

    public int getDifficulty() { return difficulty; }

    public String getStatus() { return status; }

    public Employee getEmployee() { return employee; }

    public void setTitle(String title) { this.title = title; }

    public void setDescription(String description) { this.description = description; }

    public void setDifficulty(int difficulty) { this.difficulty = difficulty; }

    public void setStatus(String status) { this.status = status; }

    public void setEmployee(Employee employee) { this.employee = employee; }
}