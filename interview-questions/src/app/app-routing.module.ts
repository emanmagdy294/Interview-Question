import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HtmlComponent } from './components/html/html.component';
import { CssComponent } from './components/css/css.component';
import { SassComponent } from './components/sass/sass.component';
import { JavaScriptComponent } from './components/java-script/java-script.component';
import { AngularComponent } from './components/angular/angular.component';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { MoreComponent } from './components/more/more.component';

const routes: Routes = [
  { path: '', redirectTo: 'html', pathMatch: 'full' },
  { path: 'html', component: HtmlComponent },
  { path: 'css', component: CssComponent },
  { path: 'sass', component: SassComponent },
  { path: 'js', component: JavaScriptComponent },
  { path: 'angular', component: AngularComponent },
  { path: 'more', component: MoreComponent },
  { path: '**', component: NotfoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
