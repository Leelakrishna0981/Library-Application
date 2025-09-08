package com.example.library.controller;

import com.example.library.model.Student;
import com.example.library.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    @Autowired
    private StudentRepository studentRepo;

    @GetMapping
    public List<Student> getAll() {
        return studentRepo.findAll();
    }

    @PostMapping
    public Student save(@RequestParam String name,
                        @RequestParam String className,
                        @RequestParam(required = false) MultipartFile photo,
                        @RequestParam(required = false) MultipartFile video) throws IOException {
        Student student = new Student();
        student.setName(name);
        student.setClassName(className);
        if (photo != null && !photo.isEmpty()) {
            Path photoPath = Paths.get("uploads/photos/" + photo.getOriginalFilename());
            Files.createDirectories(photoPath.getParent());
            Files.write(photoPath, photo.getBytes());
            student.setPhoto(photoPath.toString());
        }
        if (video != null && !video.isEmpty()) {
            Path videoPath = Paths.get("uploads/videos/" + video.getOriginalFilename());
            Files.createDirectories(videoPath.getParent());
            Files.write(videoPath, video.getBytes());
            student.setVideo(videoPath.toString());
        }
        return studentRepo.save(student);
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @RequestBody Student student) {
        student.setId(id);
        return studentRepo.save(student);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        studentRepo.deleteById(id);
    }
}
