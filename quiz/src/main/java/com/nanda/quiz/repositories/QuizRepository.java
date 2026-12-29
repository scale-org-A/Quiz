package com.nanda.quiz.repositories;

import com.nanda.quiz.entity.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuizRepository extends JpaRepository<Quiz, Integer>{

}
