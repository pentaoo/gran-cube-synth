import {phraseMarkPaths} from './phrase-marks';

export const finishDuration = 245;

// Base and edge colours are sRGB. Shading combines them in linear light.
export const finishes = {
  boom:    {base:'#393278', edge:'#9777ff', soundColor:'#bfa5ff', roughness:.23, metal:.36, scatter:.11, glow:.15, grain:.145},
  noir:    {base:'#dfd8c6', edge:'#f4cba3', roughness:.49, metal:0,   scatter:.28, glow:0, grain:.13},
  house:   {base:'#21675f', edge:'#72d9c0', roughness:.18, metal:.16, scatter:.11, glow:0, grain:0},
  dub:     {base:'#583726', edge:'#d39455', soundColor:'#f6ae66', roughness:.57, metal:0, scatter:.06, glow:0, grain:.31},
  ambient: {base:'#adb6cb', edge:'#dcccf4', roughness:.33, metal:.04, scatter:.36, glow:0, grain:.02},
  wave:    {base:'#222341', edge:'#ec5dcb', roughness:.23, metal:.48, scatter:.04, glow:1, grain:0},
};

export function installPlateArt(svg){
  svg.innerHTML=`<defs>${phraseMarkPaths.map(({stroke,fill},i)=>`
    <g id="engraving-${i}" transform="translate(31 31) scale(.792)">
      ${stroke?`<path d="${stroke}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`:''}
      ${fill?`<path d="${fill}" fill="currentColor"/>`:''}
    </g>`).join('')}</defs>`;
}

export function paintGenre(host,id){
  const finish=finishes[id];
  host.dataset.material=id;
  host.style.setProperty('--cube-shell',finish.base);
  host.style.setProperty('--cube-rim',finish.edge);
  host.style.setProperty('--cube-mark',finish.scatter>.2?'#241f38':'#f1ecff');
  host.style.setProperty('--cube-shine',String(1-finish.roughness));
}
