import { Component, Output, EventEmitter} from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-search',
  imports: [MatInputModule, MatButtonModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
  standalone:true
})
export class Search {

////////////////////////Component communication////////////////////////////////////
  @Output() searchEvent = new EventEmitter<string>()
onSearch(){
  console.log("onSearch")
  this.searchEvent.emit(this.data)
}
data:any;
onChange(event:any){
  console.log("on Change called", event.target.value)
  this.data=event.target.value
}
}
