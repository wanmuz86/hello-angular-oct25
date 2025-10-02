import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
// To perform component initialization, we implement OnInit interface
export class Counter implements OnInit{
  // Expecting max to be passed from parent Component
  @Input() max:number = 10;
  @Input() min:number = 0;
  @Input() initialValue:number = 0;
  @Input() counterName:string = "Counter"

  countValue: number = this.initialValue;

  // method to be implemented with OnInit interface
  ngOnInit(): void {
    this.countValue = this.initialValue;
  }

  // Create a function to increase the countValue by 1
  increment(){
    this.countValue++;
  }

  decrement(){
    this.countValue--;
  }

  reset(){
    this.countValue = this.initialValue;
  }
}
