import { useState } from 'react';
import { Container, Button, Stack } from 'react-bootstrap';
import './App.css';

function App() {
  const [numbers, setNumbers] = useState<number[]>([]);

  const generateNumbers = () => {
    const lottoNumbers: number[] = [];
    while (lottoNumbers.length < 6) {
      const num = Math.floor(Math.random() * 45) + 1;
      if (!lottoNumbers.includes(num)) {
        lottoNumbers.push(num);
      }
    }
    setNumbers(lottoNumbers.sort((a, b) => a - b));
  };

  const getBallColor = (num: number) => {
    if (num <= 10) return '#fbc400'; // Yellow
    if (num <= 20) return '#69c8f2'; // Blue
    if (num <= 30) return '#ff7272'; // Red
    if (num <= 40) return '#aaa';    // Grey
    return '#b0d840';                // Green
  };

  return (
    <Container className="d-flex flex-column justify-content-center align-items-center vh-100">
      <h1 className="mb-5 fw-bold text-primary">로또 번호 생성기</h1>
      
      <div className="lotto-container mb-5">
        <Stack direction="horizontal" gap={3} className="justify-content-center">
          {numbers.length > 0 ? (
            numbers.map((num, idx) => (
              <div
                key={idx}
                className="lotto-ball"
                style={{ backgroundColor: getBallColor(num) }}
              >
                {num}
              </div>
            ))
          ) : (
            <div className="text-muted fs-4">버튼을 눌러 번호를 생성하세요!</div>
          )}
        </Stack>
      </div>

      <Button 
        variant="primary" 
        size="lg" 
        onClick={generateNumbers}
        className="px-5 py-3 rounded-pill shadow-sm fw-bold"
      >
        번호 생성하기
      </Button>
    </Container>
  );
}

export default App;