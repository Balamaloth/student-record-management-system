
package com.studentapp.service;

import com.studentapp.entity.Student;
import com.studentapp.exception.StudentNotFoundException;
import com.studentapp.repository.StudentRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Add student
    public Student addStudent(Student student) {
        student.setId(null); // never let a new record overwrite an old one
        student.setEmail(student.getEmail().toLowerCase());
        return studentRepository.save(student);
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    
public Student getStudentById(Long id) {
    return studentRepository.findById(id)
            .orElseThrow(() ->
                new StudentNotFoundException(
                    "Student not found with ID: " + id
                )
            );
}


    // Update student
    public Student updateStudent(Long id, Student updatedStudent) {

        Student student = getStudentById(id);

        student.setName(updatedStudent.getName());
        student.setAge(updatedStudent.getAge());
        student.setGender(updatedStudent.getGender());
        student.setCourse(updatedStudent.getCourse());
        student.setEmail(updatedStudent.getEmail().toLowerCase());
        student.setPhone(updatedStudent.getPhone());
        student.setMarks(updatedStudent.getMarks());

        return studentRepository.save(student);
    }

    // Search by name, email or course
    public List<Student> searchStudents(String q) {
        return studentRepository
                .findByNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrCourseContainingIgnoreCase(q, q, q);
    }

    // Delete student
    public void deleteStudent(Long id) {
        Student student = getStudentById(id);
        studentRepository.delete(student);
    }
}
