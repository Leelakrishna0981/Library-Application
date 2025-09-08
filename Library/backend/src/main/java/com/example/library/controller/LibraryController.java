package com.example.library.controller;

import com.example.library.model.Library;
import com.example.library.model.Student;
import com.example.library.model.Book;
import com.example.library.repository.LibraryRepository;
import com.example.library.repository.StudentRepository;
import com.example.library.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/libraries")
public class LibraryController {
    @Autowired
    private LibraryRepository libraryRepo;
    @Autowired
    private StudentRepository studentRepo;
    @Autowired
    private BookRepository bookRepo;

    @GetMapping
    public List<Library> getAll() {
        return libraryRepo.findAll();
    }

    @PostMapping
    public Library save(@RequestBody Library library) {
        // Assume library.student.id and library.book.id are set
        Student student = studentRepo.findById(library.getStudent().getId()).orElseThrow();
        Book book = bookRepo.findById(library.getBook().getId()).orElseThrow();
        library.setStudent(student);
        library.setBook(book);
        return libraryRepo.save(library);
    }

    @PutMapping("/{id}")
    public Library update(@PathVariable Long id, @RequestBody Library library) {
        library.setId(id);
        Student student = studentRepo.findById(library.getStudent().getId()).orElseThrow();
        Book book = bookRepo.findById(library.getBook().getId()).orElseThrow();
        library.setStudent(student);
        library.setBook(book);
        return libraryRepo.save(library);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        libraryRepo.deleteById(id);
    }
}
