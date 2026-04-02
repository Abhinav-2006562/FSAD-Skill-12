package com.klu.exp12_1.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.klu.exp12_1.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}