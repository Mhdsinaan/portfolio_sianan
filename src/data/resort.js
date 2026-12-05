export const R={name:"Eagle Red Casino Resort",phone:"+91 97477 18532",wa:"919747718532",rating:"4.8",reviews:"953",
loc:"Kolahalamedu, Elangadu Road, Kerala, India",
maps:"https://www.google.com/maps/search/?api=1&query=Eagle+Red+Casino+Resort+Kolahalamedu"};
const p=n=>`/images/resort/${n}.png`;
export const IMG={cabin:p("cabin-night"),cottages:p("cottages-day"),room:p("room-interior"),main:p("main-cottage"),pano:p("resort-panorama"),mist:p("resort-mist")};
export const NAV=[["/","Home"],["/about","About"],["/rooms","Rooms"],["/facilities","Facilities"],["/gallery","Gallery"],["/reviews","Reviews"],["/contact","Contact"]];
export const ROOMS=[
{id:"room",name:"Cozy Room Interior",img:IMG.room,more:[IMG.room],d:"Warm wooden finishes, large windows and inviting interiors create a comfortable space to unwind."},
{id:"cabin",name:"A-Frame Cabin",img:IMG.cabin,more:[IMG.cabin,IMG.cottages],d:"Distinctive triangular architecture surrounded by the natural beauty of the hills."},
{id:"cottage",name:"Cottage Stay",img:IMG.main,more:[IMG.main,IMG.cottages],d:"Discover charming cottage architecture and scenic surroundings."}];
// Add verified facilities here later.
export const FACILITIES=[
["Scenic Valley Views","Discover beautiful mountain and valley landscapes surrounding the resort.",IMG.pano],
["Distinctive Architecture","Experience the visual charm of the resort\u2019s distinctive A-frame cottages.",IMG.cottages],
["Welcoming Interiors","Enjoy warm wooden finishes and inviting accommodation spaces.",IMG.room],
["Natural Surroundings","Discover a setting surrounded by greenery and scenic landscapes.",IMG.mist],
["Peaceful Mountain Atmosphere","Take time to relax and enjoy the calm surroundings.",IMG.cabin]];
export const GALLERY=[
{src:IMG.cabin,cap:"A-frame cabin at dusk",cat:"Cottages",h:520},{src:IMG.cottages,cap:"A-frame cottages",cat:"Cottages",h:300},
{src:IMG.room,cap:"Room with wooden ceiling and large windows",cat:"Rooms",h:340},{src:IMG.main,cap:"Main cottage with balcony",cat:"Resort Exterior",h:460},
{src:IMG.pano,cap:"Resort among the greenery",cat:"Nature",h:300},{src:IMG.mist,cap:"Misty resort exterior",cat:"Nature",h:260}];
