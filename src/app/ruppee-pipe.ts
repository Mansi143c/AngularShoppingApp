import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ruppee',
})
export class RuppeePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return "₹ "+value;        
  }

}
