import './style.css';
import { WebGLRenderer, PerspectiveCamera } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { makeScene } from './scene.js';
const r = new WebGLRenderer({antialias:true}); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight); document.body.appendChild(r.domElement);
const c = new PerspectiveCamera(60, innerWidth/innerHeight, .1, 100); c.position.z = 3; new OrbitControls(c, r.domElement);
const [s,k] = makeScene(); r.setAnimationLoop(t => { k.rotation.x = t/900; r.render(s,c); });
document.getElementById('hud').textContent = 'three r' + (await import('three')).REVISION + ' dpr ' + devicePixelRatio;
