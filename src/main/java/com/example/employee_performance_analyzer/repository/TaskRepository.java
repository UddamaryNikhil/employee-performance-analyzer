package com.example.employee_performance_analyzer.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.employee_performance_analyzer.dto.LeaderboardDTO;
import com.example.employee_performance_analyzer.entity.Task;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    // find tasks of employee with status
    List<Task> findByEmployeeIdAndStatus(Long employeeId, String status);

    // leaderboard query
    @Query("""
    SELECT new com.example.employee_performance_analyzer.dto.LeaderboardDTO(
        e.name, SUM(t.difficulty)
    )
    FROM Task t
    JOIN t.employee e
    WHERE t.status = 'COMPLETED'
    GROUP BY e.name
    ORDER BY SUM(t.difficulty) DESC
    """)
    List<LeaderboardDTO> getLeaderboard();

    // delete tasks when employee is deleted
    void deleteByEmployeeId(Long employeeId);

}