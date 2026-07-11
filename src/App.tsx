import './App.css';

function App() {
  return (
    <>
      <header className="hero" aria-labelledby="hero-title">
        <div className="container hero-inner">
          <h1 id="hero-title" className="hero-title">
            Akbar Zaqi Fiktarizaen
          </h1>
          <p className="hero-subtitle">
            Developing intelligent vision systems for robotics, and real-time object detection.
          </p>
          <div className="hero-links">
            <a href="https://github.com/akbarzaqi" target="_blank" rel="noopener noreferrer" className="link link--primary" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              GitHub
            </a>
            <a href="https://linkedin.com/in/akbarzaqi" target="_blank" rel="noopener noreferrer" className="link link--secondary" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
            <a href="mailto:zakiakbar143@gmail.com" className="link link--secondary" aria-label="Email">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              Email
            </a>
          </div>
        </div>
        <div className="hero-bg" aria-hidden="true">
          <div className="grid-line"></div>
          <div className="grid-line"></div>
          <div className="grid-line"></div>
          <div className="grid-line"></div>
        </div>
      </header>

      <main>
        <section className="section about" aria-labelledby="about-title">
          <div className="container">
            <header className="section-header">
              <h2 id="about-title" className="section-title">About</h2>
            </header>
            <div className="about-content">
              <p className="about-text">
                Mahasiswa tingkat akhir Program Studi Informatika Universitas Ahmad Dahlan yang memiliki minat dan fokus pada bidang Computer Vision, Deep Learning, dan Machine Learning, khususnya dalam pengembangan sistem deteksi objek serta pelacakan objek secara real-time.
              </p>
              <p className="about-text">
                Berpengalaman menggunakan bahasa pemrograman C++ dan Python, serta framework seperti OpenCV, PyTorch, TensorRT, dan ROS untuk membangun solusi berbasis kecerdasan buatan. Terbiasa menggunakan sistem operasi Linux sebagai lingkungan pengembangan dan eksplorasi teknologi baru.
              </p>
              <p className="about-text">
                Mampu bekerja secara mandiri maupun dalam tim, serta memiliki semangat belajar yang tinggi untuk mengembangkan teknologi berbasis AI dan Computer Vision.
              </p>
            </div>
          </div>
        </section>

        <section className="section work" aria-labelledby="work-title">
          <div className="container">
            <header className="section-header">
              <h2 id="work-title" className="section-title">Selected Work</h2>
              <span className="section-count">6 repositories</span>
            </header>
            <div className="grid grid--work">
              <article className="card" data-category="Robotics · Perception">
                <div className="card-header">
                </div>
                <h3 className="card-title">Monocular Vision-Based Distance Estimation</h3>
                <p className="card-desc">
                  Estimasi jarak bola real-time dari satu kamera menggunakan YOLOv8 dan model kamera pinhole hasil kalibrasi focal length. Untuk robot sepak bola humanoid.
                </p>
                <div className="card-tags">
                  <span className="tag">YOLOv8</span>
                  <span className="tag">OpenCV</span>
                  <span className="tag">Camera Calibration</span>
                </div>
                <footer className="card-footer">
                  <a href="https://github.com/akbarzaqi/YOLO-calculate-distance" target="_blank" rel="noopener noreferrer" className="card-repo">YOLO-calculate-distance</a>
                  <a href="https://github.com/akbarzaqi/YOLO-calculate-distance" target="_blank" rel="noopener noreferrer" className="card-arrow" aria-label="View on GitHub">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </footer>
              </article>

              <article className="card" data-category="Deep Learning · Safety">
                <div className="card-header">
                </div>
                <h3 className="card-title">Video-Based Violence Detection (YOLO)</h3>
                <p className="card-desc">
                  Deteksi tindak kekerasan dari aliran video secara langsung, memanfaatkan deteksi objek dan perilaku berbasis YOLO pada tiap frame.
                </p>
                <div className="card-tags">
                  <span className="tag">YOLO</span>
                  <span className="tag">OpenCV</span>
                  <span className="tag">Video Processing</span>
                </div>
                <footer className="card-footer">
                  <a href="https://github.com/akbarzaqi/yolov26" target="_blank" rel="noopener noreferrer" className="card-repo">yolov26</a>
                  <a href="https://github.com/akbarzaqi/yolov26" target="_blank" rel="noopener noreferrer" className="card-arrow" aria-label="View on GitHub">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </footer>
              </article>

              <article className="card" data-category="Deep Learning · Sequence">
                <div className="card-header">
                  <span className="card-category">Deep Learning · Sequence</span>
                </div>
                <h3 className="card-title">AI-Based Violence Detection (LSTM)</h3>
                <p className="card-desc">
                  Mengenali pola kekerasan lewat analisis temporal antar-frame video menggunakan LSTM, bukan hanya dari frame tunggal.
                </p>
                <div className="card-tags">
                  <span className="tag">LSTM</span>
                  <span className="tag">TensorFlow/Keras</span>
                  <span className="tag">Feature Extraction</span>
                </div>
                <footer className="card-footer">
                  <a href="https://github.com/akbarzaqi/violence_detection" target="_blank" rel="noopener noreferrer" className="card-repo">violence_detection</a>
                  <a href="https://github.com/akbarzaqi/violence_detection" target="_blank" rel="noopener noreferrer" className="card-arrow" aria-label="View on GitHub">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </footer>
              </article>

              <article className="card" data-category="Robotics · HCI">
                <div className="card-header">
                  <span className="card-category">Robotics · HCI</span>
                </div>
                <h3 className="card-title">Hand Gesture TurtleBot3 Control</h3>
                <p className="card-desc">
                  Mengendalikan robot TurtleBot3 lewat gestur tangan yang ditangkap kamera, menggabungkan computer vision dengan integrasi ROS.
                </p>
                <div className="card-tags">
                  <span className="tag">OpenCV</span>
                  <span className="tag">ROS</span>
                  <span className="tag">TurtleBot3</span>
                </div>
                <footer className="card-footer">
                  <a href="https://github.com/akbarzaqi/tb3_controller_hand_gesture" target="_blank" rel="noopener noreferrer" className="card-repo">tb3_controller_hand_gesture</a>
                  <a href="https://github.com/akbarzaqi/tb3_controller_hand_gesture" target="_blank" rel="noopener noreferrer" className="card-arrow" aria-label="View on GitHub">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </footer>
              </article>

              <article className="card" data-category="Computer Vision">
                <div className="card-header">
                  <span className="card-category">Computer Vision</span>
                </div>
                <h3 className="card-title">Real-Time Color Detection System</h3>
                <p className="card-desc">
                  Deteksi dan pelacakan warna objek secara real-time dari feed kamera, berguna sebagai modul input untuk sistem robotika yang lebih besar.
                </p>
                <div className="card-tags">
                  <span className="tag">OpenCV</span>
                  <span className="tag">Python</span>
                  <span className="tag">HSV Color Space</span>
                </div>
                <footer className="card-footer">
                  <a href="https://github.com/akbarzaqi/real-time-color-detection" target="_blank" rel="noopener noreferrer" className="card-repo">real-time-color-detection</a>
                  <a href="https://github.com/akbarzaqi/real-time-color-detection" target="_blank" rel="noopener noreferrer" className="card-arrow" aria-label="View on GitHub">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </footer>
              </article>

              <article className="card" data-category="Computer Vision">
                <div className="card-header">
                  <span className="card-category">Computer Vision</span>
                </div>
                <h3 className="card-title">Real-Time Face Recognition (Haar + LBPH)</h3>
                <p className="card-desc">
                  Pipeline pengenalan wajah klasik — deteksi dengan Haar Cascade, pengenalan identitas dengan LBPH — berjalan real-time tanpa model deep learning berat.
                </p>
                <div className="card-tags">
                  <span className="tag">Haar Cascade</span>
                  <span className="tag">LBPH</span>
                  <span className="tag">OpenCV</span>
                </div>
                <footer className="card-footer">
                  <a href="https://github.com/akbarzaqi/face-recognition" target="_blank" rel="noopener noreferrer" className="card-repo">face-recognition</a>
                  <a href="https://github.com/akbarzaqi/face-recognition" target="_blank" rel="noopener noreferrer" className="card-arrow" aria-label="View on GitHub">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  </a>
                </footer>
              </article>
            </div>
          </div>
        </section>

        <section className="section skills" aria-labelledby="skills-title">
          <div className="container">
            <header className="section-header">
              <h2 id="skills-title" className="section-title">Skills & Tech Stack</h2>
            </header>
            <div className="skills-grid">
              <div className="skill-group">
                <h3 className="skill-group-title">Computer Vision & ML</h3>
                <ul className="skill-list">
                  <li className="skill-item"><span className="skill-name">OpenCV</span></li>
                  <li className="skill-item"><span className="skill-name">YOLO</span></li>
                  <li className="skill-item"><span className="skill-name">PyTorch</span></li>
                  <li className="skill-item"><span className="skill-name">TensorFlow/Keras</span></li>
                  <li className="skill-item"><span className="skill-name">LSTM / RNN</span></li>
                  <li className="skill-item"><span className="skill-name">MediaPipe</span></li>
                  <li className="skill-item"><span className="skill-name">Classical CV (Haar, LBPH, HOG)</span></li>
                </ul>
              </div>
              <div className="skill-group">
                <h3 className="skill-group-title">Robotics & Embedded</h3>
                <ul className="skill-list">
                  <li className="skill-item"><span className="skill-name">ROS / ROS2</span></li>
                  <li className="skill-item"><span className="skill-name">NVIDIA Jetson</span></li>
                </ul>
              </div>
              <div className="skill-group">
                <h3 className="skill-group-title">Languages & Tools</h3>
                <ul className="skill-list">
                  <li className="skill-item"><span className="skill-name">Python</span></li>
                  <li className="skill-item"><span className="skill-name">C++</span></li>
                  <li className="skill-item"><span className="skill-name">Linux / Bash</span></li>
                  <li className="skill-item"><span className="skill-name">Git / GitHub</span></li>
                  <li className="skill-item"><span className="skill-name">Docker</span></li>
                  <li className="skill-item"><span className="skill-name">CI/CD</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" role="contentinfo">
        <div className="container footer-inner">
          <p className="footer-copyright">© 2026 Fiktarizaen</p>
          <div className="footer-links">
            <a href="https://github.com/akbarzaqi" target="_blank" rel="noopener noreferrer" className="footer-link" aria-label="GitHub">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a href="https://linkedin.com/in/akbarzaqi" target="_blank" rel="noopener noreferrer" className="footer-link" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="mailto:zakiakbar143@gmail.com" className="footer-link" aria-label="Email">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;