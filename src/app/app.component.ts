import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AllTaskComponent } from './all-task/all-task.component';
import { HeaderComponent } from './header/header.component';
import { GoalsComponent } from './goals/goals.component';
import { NoteComponent } from './note/note.component';
import { Task } from './Type';
import { FormComponent } from './form/form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormComponent,RouterOutlet,GoalsComponent, AllTaskComponent,HeaderComponent,NoteComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent{
  AllTasks:Task[]=[
    {
      id:1,
      text:"hello world!",
      state:false
    },{
      id:2,
      text:"bye world!",
      state:true
    }
  ]
  // logic of header
  NewDate:string=new Date().toLocaleDateString('en-US');

  //logic-all-task
  ChangState(x:Task){
    this.AllTasks.filter(a=>a.id===x.id)[0].state=x.state;
  }
  DeleteText(x:number){
    this.AllTasks=this.AllTasks.filter(a=>a.id!==x);
    this.AllTasks=this.AllTasks.map( (n,index) =>({...n,id:index+1}));
    this.NewId=this.AllTasks[this.AllTasks.length-1]?.id+1;
  }
  NewObject!:Task;
  //logic of form
  FormShowBoolean:boolean=false;
  onShowForm(){
    this.NewId=this.AllTasks[this.AllTasks.length-1]?.id+1;
    this.FormShowBoolean=!this.FormShowBoolean;
    this.NewObject={
      id:this.NewId,text:"",state:false
    }
  }
  NewFormObject!:Task;
  NewId:number=this.AllTasks[this.AllTasks.length-1]?.id+1;
  onAddToList(x:Task){
    // console.log(x)
    x.id=x.id||1
    // console.log(x)
    if(!this.AllTasks.includes(x)){
      this.AllTasks.splice(x.id-1,1,x)
    }
  }
}
