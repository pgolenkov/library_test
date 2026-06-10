const SimplePdf = () => {
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1>Тест Ferrum + React</h1>
      <p>Этот PDF сгенерирован из React-компонента через безголовый Chrome</p>
      <p>Время генерации: {new Date().toLocaleString()}</p>
    </div>
  );
};

export default SimplePdf;