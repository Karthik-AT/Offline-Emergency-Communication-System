package com.emergency.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.emergency.backend.model.Alert;
import com.emergency.backend.repository.AlertRepository;

@Service
public class AlertService {

    @Autowired
    private AlertRepository repo;

    // SAVE ALERT

    public Alert saveAlert(Alert alert) {

        if(alert.getStatus() == null){

            alert.setStatus("Pending");
        }

        return repo.save(alert);
    }

    // GET ALL ALERTS

    public List<Alert> getAllAlerts() {

        return repo.findAll();
    }

    // DELETE ALERT

    public void deleteAlert(Long id) {

        repo.deleteById(id);
    }

    // UPDATE STATUS

    public Alert updateStatus(Long id) {

        Alert alert = repo.findById(id).orElse(null);

        if(alert != null){

            alert.setStatus("Resolved");

            return repo.save(alert);
        }

        return null;
    }
}