package com.example.employee_performance_analyzer.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.employee_performance_analyzer.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

}