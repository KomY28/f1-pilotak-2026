import { Injectable } from '@angular/core';


export interface F1Pilot {
  id: string;
  name: string;
  team: string;
  avatar: string;
  bio: string;
}

@Injectable({
  providedIn: 'root' 
})
export class DriversService {

  
  private allDrivers: F1Pilot[] = [
    { id: 'p1', name: 'Lando Norris', team: 'McLaren', avatar: 'pilot-1.jpg', bio: 'A McLaren brit sztárja, a mezőny egyik leggyorsabb pilótája, aki folyamatosan a világbajnoki címért harcol.' },
    { id: 'p2', name: 'Oscar Piastri', team: 'McLaren', avatar: 'pilot-2.jpg', bio: 'A jégember Ausztráliából. Higgadt, precíz, és tökéletes párost alkot Norrisszal a McLarennél.' },
    { id: 'p3', name: 'Max Verstappen', team: 'Red Bull Racing', avatar: 'pilot-3.jpg', bio: 'A modern F1 legdominánsabb alakja, aki az új technikai érában is a Red Bull vezérpilótája maradt.' },
    { id: 'p4', name: 'Isack Hadjar', team: 'Red Bull Racing', avatar: 'pilot-4.jpg', bio: 'Hatalmas lehetőséghez jutott: a Red Bull felhozta Verstappen mellé a nagycsapatba, hogy bizonyítsa rátermettségét.' },
    { id: 'p5', name: 'Charles Leclerc', team: 'Ferrari', avatar: 'pilot-5.jpg', bio: 'A Ferrari saját nevelésű hercege, aki immár a sportág legsikeresebb pilótája mellett harcol a Scuderia sikeréért.' },
    { id: 'p6', name: 'Lewis Hamilton', team: 'Ferrari', avatar: 'pilot-6.jpg', bio: 'A sportág legendája, aki a Mercedes után a Ferrarinál próbálja megszerezni az áhított nyolcadik világbajnoki címet.' },
    { id: 'p7', name: 'George Russell', team: 'Mercedes', avatar: 'pilot-7.jpg', bio: 'A Mercedes vitathatatlan vezére Hamilton távozása után. Tapasztalt és okos versenyző.' },
    { id: 'p8', name: 'Kimi Antonelli', team: 'Mercedes', avatar: 'pilot-8.jpg', bio: 'A Mercedes olasz csodagyereke, a jövő legnagyobb ígérete, aki már most a legjobbak vérét szívja.' },
    { id: 'p9', name: 'Fernando Alonso', team: 'Aston Martin', avatar: 'pilot-9.jpg', bio: 'A kortalan spanyol zseni. Bőven 40 felett is hihetetlen reflexekkel hozza ki a maximumot az autóból.' },
    { id: 'p10', name: 'Lance Stroll', team: 'Aston Martin', avatar: 'pilot-10.jpg', bio: 'A csapat állandó pontja. Képes váratlanul kiugró teljesítményekre, és hatalmas rutinnal rendelkezik.' },
    { id: 'p11', name: 'Pierre Gasly', team: 'Alpine', avatar: 'pilot-11.jpg', bio: 'A francia csapat rutinos francia vezére, aki mindig a maximumot hozza ki a középmezőnyben.' },
    { id: 'p12', name: 'Franco Colapinto', team: 'Alpine', avatar: 'pilot-12.jpg', bio: 'Az argentin közönségkedvenc, aki a Williams beugrásai után az Alpine-nál kapott állandó ülést a mezőnyben.' },
    { id: 'p13', name: 'Alexander Albon', team: 'Williams', avatar: 'pilot-13.jpg', bio: 'A Williams újjáépítésének kulcsfigurája. Kiválóan védekezik és mestere a gumikezelésnek.' },
    { id: 'p14', name: 'Carlos Sainz', team: 'Williams', avatar: 'pilot-14.jpg', bio: 'A "Smooth Operator" a Ferraritól hozta bajnoki tapasztalatát, hogy a Williamst ismét a csúcsra juttassa.' },
    { id: 'p15', name: 'Nico Hülkenberg', team: 'Audi', avatar: 'pilot-15.jpg', bio: 'A német veterán, aki az új Audi gyári projektjének alapköve. Rendkívül megbízható a kvalifikációkon.' },
    { id: 'p16', name: 'Gabriel Bortoleto', team: 'Audi', avatar: 'pilot-16.jpg', bio: 'Fiatal brazil tehetség, aki az F3-as bajnoki cím után az Audi színeiben építi F1-es karrierjét.' },
    { id: 'p17', name: 'Esteban Ocon', team: 'Haas', avatar: 'pilot-17.jpg', bio: 'Kemény, kompromisszumot nem ismerő versenyző, aki a Haasnál vezérpilótaként találta meg a helyét.' },
    { id: 'p18', name: 'Oliver Bearman', team: 'Haas', avatar: 'pilot-18.jpg', bio: 'A Ferrari akadémistája, aki lenyűgöző beugrásaival bizonyította, hogy a Forma-1-ben a helye.' },
    { id: 'p19', name: 'Liam Lawson', team: 'Racing Bulls', avatar: 'pilot-19.jpg', bio: 'Az új-zélandi pilóta végleg megkapta a bizalmat, és stabil teljesítménnyel hálálja meg a csapatnak.' },
    { id: 'p20', name: 'Arvid Lindblad', team: 'Racing Bulls', avatar: 'pilot-20.jpg', bio: 'A tinédzser csodagyerek, aki rohamtempóban jutott fel az F1-be a Red Bull nevelőcsapatához.' },
    { id: 'p21', name: 'Sergio Pérez', team: 'Cadillac', avatar: 'pilot-21.jpg', bio: 'A mexikói miniszter a Red Bullos évek után az új, amerikai Cadillac csapatál kamatoztatja gigantikus rutinját.' },
    { id: 'p22', name: 'Valtteri Bottas', team: 'Cadillac', avatar: 'pilot-22.jpg', bio: 'A többszörös futamgyőztes finn pilóta lett a vadonatúj Cadillac projekt másik oszlopa.' }
  ];

 
  getPilots() {
    return this.allDrivers;
  }
}