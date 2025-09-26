import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges, OnChanges, output } from '@angular/core';
import { FormGroup, FormBuilder, Validator, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../Type';
import { state } from '@angular/animations';
@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent implements OnChanges {
  //logic of exit
  @Input() FormShowBool!: boolean;
  @Output() SetFormShowBool = new EventEmitter<boolean>();
  onExit() {
    this.FormShowBool = !this.FormShowBool;
    this.SetFormShowBool.emit(this.FormShowBool);
    this.form.reset();
  }
  //logic of building form
  @Input() DataToEdit!: Task;
  @Output() SetDataToEdit = new EventEmitter<Task>();
  form!: FormGroup;
  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      id:null,
      text: ["", Validators.required],
      state:false
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['DataToEdit'] && this.DataToEdit) {
      this.form.patchValue(this.DataToEdit);
      // console.log(this.DataToEdit)
    }
  }
  onSend() {
    // console.log(this.form.value)
    if (this.form.valid) {
      this.SetDataToEdit.emit(this.form.value as Task)
      // console.log(this.form.value)
      this.form.reset();
      this.FormShowBool = !this.FormShowBool;
      this.SetFormShowBool.emit(this.FormShowBool);
    }
  }
  // logic of cancel
  onCancel() {
    this.form.reset();
    this.FormShowBool = !this.FormShowBool;
    this.SetFormShowBool.emit(this.FormShowBool);
  }
  //etc
}
