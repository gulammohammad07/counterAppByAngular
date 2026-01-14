import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App{
  count=0;

  clickBtn(val:string){
    if(val==='plus'){
      this.count=this.count+1;
    }else if(val==='minus'){
      if(this.count>0){
        this.count=this.count-1;
      }else{
        this.count=0;
      }
    }else{
      this.count=0;
    }

  }

}