import { useState } from 'react';

export default function SenhaSecreta() {
    const [senha, setSenha] = useState('');
    const senhaCorreta = senha === 'REACT123';

    return (
        <div>
            <input
                type='text'
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                placeholder='Digite a senha'
            />
            <p style={{ color: senhaCorreta ? '#a3e635' : '#dc2626', fontWeight: '700' }}>
                {senhaCorreta ? 'Acesso Concedido' : 'Acesso Negado!'}
            </p>
        </div>
    );
}
