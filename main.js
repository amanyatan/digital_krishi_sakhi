import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'
import { createClient } from '@supabase/supabase-js'

//DATABASE MANAGEMENT
  const SUPABASE_URL = "https://zkqbcevvgxsgwqlodixl.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InprcWJjZXZ2Z3hzZ3dxbG9kaXhsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5MjE3NzEsImV4cCI6MjA3MzQ5Nzc3MX0.pV3Fuhgs56t8T7xfyr4Io9f42i2yLlUfB9ja1tXD9yA";
  const Supabase = Supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vitejs.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
`

setupCounter(document.querySelector('#counter'))

