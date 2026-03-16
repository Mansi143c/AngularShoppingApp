import { Component, Output, EventEmitter} from '@angular/core';
import {MatInputModule} from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-search',
  imports: [MatInputModule, MatButtonModule, FormsModule,RouterLink],
  templateUrl: './search.html',
  styleUrl: './search.css',
  standalone:true
})
export class Search {

//************************Component communication*****************************//
  @Output() searchEvent = new EventEmitter<string>()
onSearch(){
  console.log("onSearch")
  this.searchEvent.emit(this.data)
}
data='auto fill';

//************************ Using Data Binding Now *****************************//

/*
onChange(event:any){
  console.log("on Change called", this.data)
   this.data=event.target.value
}
*/
}
