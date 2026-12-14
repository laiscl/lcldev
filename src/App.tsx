import { HashRouter, Route, Routes } from 'react-router-dom';
import Index from './pages/Index';
import Livna from './pages/Livna';

export default function App() {
  return <HashRouter><Routes><Route path="/" element={<Index />} /><Route path="/livna" element={<Livna />} /></Routes></HashRouter>;
}
