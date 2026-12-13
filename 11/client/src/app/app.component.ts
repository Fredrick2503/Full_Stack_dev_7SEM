import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  tasks: any[] = [];
  task: string = '';
  status: boolean = false;

  url = 'http://localhost:5000';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadTasks();
  }

  // GET
  loadTasks() {
    this.http.get<any[]>(this.url).subscribe(data => {
      this.tasks = data;
    });
  }

  // POST
  addTask() {
    let obj = {
      task: this.task,
      status: this.status
    };

    this.http.post(this.url, obj).subscribe(() => {
      this.loadTasks();
      this.task = '';
      this.status = false;
    });
  }

  // UPDATE STATUS
  updateStatus(t: any) {
    t.status = !t.status;
  }

  // DELETE
  deleteTask(id: string) {
    this.http.delete(this.url + '/' + id).subscribe(() => {
      this.loadTasks();
    });
  }
}