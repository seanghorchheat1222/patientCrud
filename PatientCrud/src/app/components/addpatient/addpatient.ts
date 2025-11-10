import { Component } from "@angular/core";
import { Patient } from "../../models/Patient";
import { PatientService } from "../../services/Patient.service";

@Component({
  selector: 'app-addpatient',
  standalone: false,
  templateUrl: '../../templates/addpatient/index.html',
  styleUrl: '../../templates/addpatient/style.css'
})

export class AddPatient{
  newPatient: Patient = new Patient();

  constructor(private patientService: PatientService){}

  setPatient(){
   this.patientService.setPatient(this.newPatient).subscribe({
    next:(res) => {
      // console.log('patient', res);
      this.newPatient = new Patient();
    },
    error: (err) =>{
      console.log('Error adding patient:', err);    
    }
   })
  }


}