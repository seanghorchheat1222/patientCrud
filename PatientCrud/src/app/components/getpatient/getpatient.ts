import { Component, OnInit } from "@angular/core";
import { Patient } from "../../models/Patient";
import { PatientService } from "../../services/Patient.service";
import { Router } from "@angular/router";

@Component({
  selector: 'app-getpatient',
  standalone: false,
  templateUrl: '../../templates/getpatient/index.html',
  styleUrl: '../../templates/getpatient/style.css'
})

export class GetPatient implements OnInit
{
  patients: Patient[] = [];


  constructor(private patientService: PatientService, private router: Router){}

  ngOnInit(): void {
       this.getPatient();
  }

  getPatient(){
     this.patientService.getAllPatient().subscribe(
       respone => 
        this.patients = respone
     );
  }

  editPatient(selectedPatient: Patient){
    this.router.navigate(['/editpatient', selectedPatient.id])
  }

  deletePatient(id: number){
      this.patientService.deletePatient(id).subscribe({
        next: () => {
          this.getPatient();
        },
        error: (err) => console.log("Error delete patient:", err),
      })  
  }
}