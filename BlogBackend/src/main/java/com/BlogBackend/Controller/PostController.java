package com.BlogBackend.Controller;

import com.BlogBackend.Model.Post;
import com.BlogBackend.Service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "http://localhost:5173")
public class PostController {
    @Autowired
    private PostService service;
    @GetMapping
    public List<Post> getAll(){
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Post getOne(@PathVariable Long id){
        return service.getById(id);
    }

    @PostMapping
    public Post create(@RequestBody Post post){
        return service.create(post);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        service.delete(id);
    }

    @PutMapping("/{id}")
    public Post update(@PathVariable Long id, @RequestBody Post post){
        return service.update(id, post);
    }

}
