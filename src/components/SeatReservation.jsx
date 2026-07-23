import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import library1 from '../library1.jpg';

// 좌석 데이터
const initialSeats = [
  { id: 1,  x: 20,  y: 40, seatNumber: 'A1',  reserved: false, timer: 0 },
  { id: 2,  x: 20,  y: 120, seatNumber: 'A2',  reserved: false, timer: 0 },
  { id: 3,  x: 20,  y: 200, seatNumber: 'A3',  reserved: false, timer: 0 },
  { id: 4,  x: 20,  y: 280, seatNumber: 'A4',  reserved: false, timer: 0 },
  { id: 5,  x: 20,  y: 360, seatNumber: 'A5',  reserved: false, timer: 0 },
  { id: 6,  x: 150, y: 280, seatNumber: 'B1',  reserved: false, timer: 0 },
  { id: 7,  x: 230, y: 280, seatNumber: 'B2',  reserved: false, timer: 0 },
  { id: 8,  x: 310, y: 280, seatNumber: 'B3',  reserved: false, timer: 0 },
  { id: 9,  x: 390, y: 280, seatNumber: 'B4',  reserved: false, timer: 0 },
  { id: 10, x: 470, y: 280, seatNumber: 'B5',  reserved: false, timer: 0 },
  { id: 11, x: 150, y: 360, seatNumber: 'B6',  reserved: false, timer: 0 },
  { id: 12, x: 230, y: 360, seatNumber: 'B7',  reserved: false, timer: 0 },
  { id: 13, x: 310, y: 360, seatNumber: 'B8',  reserved: false, timer: 0 },
  { id: 14, x: 390, y: 360, seatNumber: 'B9',  reserved: false, timer: 0 },
  { id: 15, x: 470, y: 360, seatNumber: 'B10', reserved: false, timer: 0 },
];

// 스타일 컴포넌트
const Container = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const Title = styled.h2`
  margin: 0 0 10px 20px;
  font-size: 24px;
`;

const CountText = styled.p`
  margin: 0 0 20px 20px;
  font-size: 18px;
`;

const SeatContainer = styled.div`
  position: relative;
  width: 650px;
  height: 480px;
  margin-left: 0;
  margin-top: 20px;
  border: 1px solid #ccc;
  background-color: #fafafa;
`;

const LibraryImage = styled.img`
  position: absolute;
  left: 50%;
  top: 150px;
  width: 300px;
  height: 150px;
  transform: translate(-50%, -50%);
  z-index: 1;
  border: 2px solid #000;
  opacity: 0.9;
  pointer-events: none;
`;

const Seat = styled.div`
  position: absolute;
  left: ${props => props.x}px;
  top: ${props => props.y}px;
  width: 60px;
  height: 60px;
  line-height: 60px;
  text-align: center;
  font-weight: bold;
  background-color: #2ecc71;
  color: #000;
  border: 2px solid #555;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
  z-index: 2;
  overflow: hidden;
  &:hover {
    background-color: #27ae60;
  }
`;

const ReservedBar = styled.div`
  position: absolute;
  left: 0; top: 0;
  height: 100%;
  width: ${props => props.width}%;
  background: #8e44ad;
  border-radius: 6px 0 0 6px;
  transition: width 0.5s;
  z-index: 3;
  pointer-events: none;
`;

const ModalBackground = styled.div`
  position: fixed;
  z-index: 1000;
  left: 0; top: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ModalBox = styled.div`
  background: #fff;
  border-radius: 18px;
  padding: 30px 30px 20px 30px;
  min-width: 320px;
  box-shadow: 0 6px 24px rgba(0,0,0,0.18);
  position: relative;
`;

const CloseBtn = styled.button`
  position: absolute;
  right: 18px;
  top: 12px;
  background: none;
  border: none;
  font-size: 22px;
  cursor: pointer;
`;

const Input = styled.input`
  width: 100%;
  margin-bottom: 12px;
  padding: 8px;
  font-size: 16px;
`;

const ErrorMsg = styled.div`
  color: #d32f2f;
  font-size: 15px;
  margin-bottom: 8px;
`;

// 컴포넌트
export default function SeatReservation() {
  const [seats, setSeats] = useState(initialSeats);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const timerRef = useRef(null);

  // 빈 좌석 수
  const emptyCount = seats.filter(seat => !seat.reserved).length;
  const totalCount = seats.length;

  // 좌석 클릭 시 로그인 모달 열기
  function handleSeatClick(seat) {
    if (!seat.reserved) {
      setSelectedSeat(seat);
      setUserId('');
      setPassword('');
      setErrorMsg('');
      setModalOpen(true);
    }
  }

  // 로그인 후 예약 처리
  function handleReserve() {
    if (userId === 'admin' && password === '1234') {
      setSeats(seats.map(s =>
        s.id === selectedSeat.id
          ? { ...s, reserved: true, timer: 60 }
          : s
      ));
      setModalOpen(false);
    } else {
      setErrorMsg('아이디 또는 비밀번호가 올바르지 않습니다.');
    }
  }

  // 1초마다 타이머 감소
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSeats(prevSeats =>
        prevSeats.map(seat => {
          if (seat.reserved && seat.timer > 0) {
            if (seat.timer === 1) {
              // 타임아웃: 예약 해제
              return { ...seat, reserved: false, timer: 0 };
            }
            return { ...seat, timer: seat.timer - 1 };
          }
          return seat;
        })
      );
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // 보라색 바의 가로 길이 계산 (5초마다 1/12씩 줄어듦, 오른쪽→왼쪽)
  function getBarWidth(timer) {
    const step = Math.floor((60 - timer) / 5); // 0~11
    return 100 - (step * (100 / 12)); // 100%, 91.7%, ... 8.3%, 0%
  }

  return (
    <Container>
      <Title>도서관 좌석 예약 시스템</Title>
      <CountText>빈 좌석: {emptyCount} / {totalCount}</CountText>
      <SeatContainer>
        <LibraryImage src={library1} alt="Library" />
        {seats.map(seat => (
          <Seat
            key={seat.id}
            x={seat.x}
            y={seat.y}
            onClick={() => handleSeatClick(seat)}
          >
            {seat.reserved && seat.timer > 0 && (
              <ReservedBar width={getBarWidth(seat.timer)} />
            )}
            <span style={{position:'relative', zIndex:4}}>{seat.seatNumber}</span>
          </Seat>
        ))}
      </SeatContainer>
      {modalOpen && (
        <ModalBackground>
          <ModalBox>
            <CloseBtn onClick={() => setModalOpen(false)}>×</CloseBtn>
            <h3 style={{marginTop: 0, marginBottom: 12}}>
              좌석 예약 - {selectedSeat && selectedSeat.seatNumber}
            </h3>
            {errorMsg && <ErrorMsg>{errorMsg}</ErrorMsg>}
            <Input
              type="text"
              placeholder="학생ID"
              value={userId}
              onChange={e => setUserId(e.target.value)}
              autoFocus
            />
            <Input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            <Input
              type="button"
              value="예약하기"
              onClick={handleReserve}
              style={{marginTop: 8, background: '#eee', cursor: 'pointer'}}
            />
          </ModalBox>
        </ModalBackground>
      )}
    </Container>
  );
}
