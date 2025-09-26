import { Component,Input,Output,EventEmitter, output } from '@angular/core';
import { Task } from '../Type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-task',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './all-task.component.html',
  styleUrl: './all-task.component.css'
})
export class AllTaskComponent {
  // logic of state
  @Input()AllTask!:Task[];
  onChangeState(x:Task){
    x.state=!x.state;
    this.SendDataOfText.emit(x);
  }
  @Output()SendDataOfText=new EventEmitter<Task>();
  //logic of delet
  @Output()SendDeletOfText=new EventEmitter<number>();
  onDeletText(x:number){
    this.SendDeletOfText.emit(x)
  }
  // logic of edit
  @Input()FormShowBool:boolean=false;
  @Output()SetFormShowBool=new EventEmitter<boolean>();
  @Output()SendForEdit=new EventEmitter<Task>();
  onEditItem(x:Task){
    this.FormShowBool=!this.FormShowBool;
    this.SetFormShowBool.emit(this.FormShowBool);
    this.SendForEdit.emit(x)
  }
}
