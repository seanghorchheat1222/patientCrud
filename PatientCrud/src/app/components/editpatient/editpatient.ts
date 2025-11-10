import { Component, OnInit } from "@angular/core";
import { GetPatient } from "../getpatient/getpatient";
import { Patient } from "../../models/Patient";
import { ActivatedRoute, Router } from "@angular/router";
import { PatientService } from "../../services/Patient.service";

@Component({
  selector: 'app-editpatient',
  standalone: false,
  templateUrl: '../../templates/editpatient/index.html',
  styleUrl: '../../templates/editpatient/style.css'
})

export class EditPatient implements OnInit
{ 

  patient: Patient = new Patient();
  id: number = 0;

  constructor(private route: ActivatedRoute, private router: Router, private patientService: PatientService){}

  ngOnInit(): void {
      this.id = Number(this.route.snapshot.paramMap.get('id'));
      this.getPatientById(this.id);
  }

 getPatientById(id: number){
  this.patientService.getPatientById(id).subscribe({
   next: (response) => {
     this.patient = response;
   },
   error: (err) => {
    console.log("Error loading patient:", err);
   }
  });
 }

 updatePatient(){
  this.patientService.updatePatient(this.id, this.patient).subscribe({
   next: (res) => {
    this.router.navigate(['/']);
   },
   error: (err) => {
    console.log("Error updating patient:", err);
   }
  })
 }

  


}