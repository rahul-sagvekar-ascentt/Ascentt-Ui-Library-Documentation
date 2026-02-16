import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ButtonPage from './pages/ButtonPage';
import ButtonGroupPage from './pages/ButtonGroupPage';
import InputPage from './pages/InputPage';
import TextFieldPage from './pages/TextFieldPage';
import TextareaPage from './pages/TextareaPage';
import CheckboxPage from './pages/CheckboxPage';
import RadioPage from './pages/RadioPage';
import SwitchPage from './pages/SwitchPage';
import SelectPage from './pages/SelectPage';
import SliderPage from './pages/SliderPage';
import TextPage from './pages/TextPage';
import ImagePage from './pages/ImagePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="button" element={<ButtonPage />} />
        <Route path="button-group" element={<ButtonGroupPage />} />
        <Route path="input" element={<InputPage />} />
        <Route path="textfield" element={<TextFieldPage />} />
        <Route path="textarea" element={<TextareaPage />} />
        <Route path="checkbox" element={<CheckboxPage />} />
        <Route path="radio" element={<RadioPage />} />
        <Route path="switch" element={<SwitchPage />} />
        <Route path="select" element={<SelectPage />} />
        <Route path="slider" element={<SliderPage />} />
        <Route path="text" element={<TextPage />} />
        <Route path="image" element={<ImagePage />} />
      </Route>
    </Routes>
  );
}

export default App;
