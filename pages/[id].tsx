import {Site,titles} from '../site'
export function getStaticPaths(){return {paths:Object.keys(titles).filter(id=>id!=='index').map(id=>({params:{id}})),fallback:false}}
export function getStaticProps({params}:{params:{id:string}}){return {props:params}}
export default Site