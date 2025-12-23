import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-appointment-list',
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.css']
})
export class AppointmentListComponent  implements OnInit{

    newAppointmentTitle: string="";
    newAppointmentDate: Date=new Date();

    listAppoinment : Appointment [] = []

    ngOnInit(): void {
      // console.log(" got loaded");
      let saveAppointment = localStorage.getItem("appointment");

      this.listAppoinment = saveAppointment ? JSON.parse(saveAppointment) : []
    }

    addAppointment(){
      if(this.newAppointmentTitle.trim().length && this.newAppointmentDate){
        let newAppointment : Appointment = {
          id:Date.now(),
          title:this.newAppointmentTitle,
          date:this.newAppointmentDate
        }
        this.listAppoinment.push(newAppointment)

        this.newAppointmentTitle = "";
        this.newAppointmentDate= new Date();

        localStorage.setItem("appointment",JSON.stringify(this.listAppoinment))
      }
    }

    deleteAppointment(index:number){
        this.listAppoinment.splice(index,1)
        localStorage.setItem("appointment",JSON.stringify(this.listAppoinment))
    }
}
