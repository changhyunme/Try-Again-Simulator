import { useMainStore } from '../store/mainStore';

export default function InitialScreen() {
  const setCurrentScreen = useMainStore((state) => state.setCurrentScreen);

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: 'white' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80%' }}>
        <button
          onClick={() => setCurrentScreen('main')}
          style={{ padding: '20px 60px', fontSize: '24px', marginBottom: '20px', cursor: 'pointer' }}
        >
          시작
        </button>
        <button
          disabled
          style={{ padding: '20px 60px', fontSize: '24px', cursor: 'not-allowed', opacity: 0.5 }}
        >
          커스텀모드
        </button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <button style={{ padding: '10px 30px', fontSize: '16px', cursor: 'pointer' }}>
          세팅
        </button>
        <button style={{ padding: '10px 30px', fontSize: '16px', cursor: 'pointer' }}>
          헬프
        </button>
      </div>
    </div>
  );
}
