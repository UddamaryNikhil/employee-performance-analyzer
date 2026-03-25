package com.example.employee_performance_analyzer.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.employee_performance_analyzer.entity.Employee;
import com.example.employee_performance_analyzer.repository.EmployeeRepository;
import com.example.employee_performance_analyzer.repository.TaskRepository;

    import jakarta.transaction.Transactional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    public Employee saveEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }
    @Autowired
    private TaskRepository taskRepository;



    @Transactional
    public void deleteEmployee(Long id) {

    taskRepository.deleteByEmployeeId(id);

    employeeRepository.deleteById(id);

}
}