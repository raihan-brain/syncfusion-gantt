import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  RichTextEditorModule,
  ToolbarService,
  LinkService,
  ImageService,
  HtmlEditorService,
  QuickToolbarService,
  TableService,
  PasteCleanupService,
} from '@syncfusion/ej2-angular-richtexteditor';
import { ActivityGanttComponent } from './components/activity-gantt/activity-gantt.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RichTextEditorModule, ActivityGanttComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [
    ToolbarService,
    LinkService,
    ImageService,
    HtmlEditorService,
    QuickToolbarService,
    TableService,
    PasteCleanupService,
  ],
})
export class AppComponent {
  title = 'sync-dmeo-t1';
}
