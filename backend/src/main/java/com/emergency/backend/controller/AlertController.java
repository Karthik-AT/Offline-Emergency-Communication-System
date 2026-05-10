package com.emergency.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.emergency.backend.model.Alert;
import com.emergency.backend.service.AlertService;

@RestController
@RequestMapping("/alerts")
@CrossOrigin
public class AlertController {

    @Autowired
    private AlertService service;

    // SEND ALERT

    @PostMapping
    public Alert sendAlert(@RequestBody Alert alert) {

        return service.saveAlert(alert);
    }

    // GET ALL ALERTS

    @GetMapping
    public List<Alert> getAllAlerts() {

        return service.getAllAlerts();
    }

    // DELETE ALERT

    @DeleteMapping("/{id}")
    public void deleteAlert(@PathVariable Long id) {

        service.deleteAlert(id);
    }

    // UPDATE STATUS

    @PutMapping("/{id}")
    public Alert updateStatus(@PathVariable Long id) {

        return service.updateStatus(id);
    }
}