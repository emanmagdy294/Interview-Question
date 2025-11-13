import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/header/header.component';
import { HtmlComponent } from './components/html/html.component';
import { SassComponent } from './components/sass/sass.component';
import { FooterComponent } from './shared/footer/footer.component';
import { CssComponent } from './components/css/css.component';
import { JavaScriptComponent } from './components/java-script/java-script.component';
import { AngularComponent } from './components/angular/angular.component';
import { MoreComponent } from './components/more/more.component';
import { NotfoundComponent } from './components/notfound/notfound.component';
import { HashLocationStrategy, LocationStrategy } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HtmlComponent,
    CssComponent,
    SassComponent,
    JavaScriptComponent,
    AngularComponent,
    NotfoundComponent,
    MoreComponent,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [{ provide: LocationStrategy, useClass: HashLocationStrategy }],
  bootstrap: [AppComponent],
})
export class AppModule {}
