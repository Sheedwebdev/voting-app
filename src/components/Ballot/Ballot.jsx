import React  from 'react';
import styled from 'styled-components';

  function Ballot() {
    const [candidate, setCandidate] = React.useState();
    const id = React.useId();

    const CANDIDATES =['Malcom X', 
      'Martin Luther King Jr.',
      'Booker T. Washington', 
      'W.E.B. Dubois', 
      'Markus Garvey',
      'Harriet Tubman'
    ]

    return (
      <Form onSubmit={(e) => {
        e.preventDefault();
      }}>
        <Fieldset>
          <Legend>Vote for your Presidential Candidate</Legend>
          {CANDIDATES.map((option) => (
            <Container key={option}>
              <input 
                type='radio'
                name='black-empowerment'
                id={`${id}-${option}`}
                value={option}
                checked={option === candidate}
                onChange={(e) => {
                  setCandidate(e.target.value);
                }}
              />
              <Label htmlFor={`${id}-${option}`}>
                {option}
              </Label>
            </Container>
          ))}
        </Fieldset>
      </Form>
    );
  }


  const Label = styled.label`
    font-size: 1.25rem;
    font-weight: 450;
    cursor: pointer;
  `;

  
 const Legend = styled.legend`
    font-size: 1.5rem;
    font-weight: 600;
  `;

  const Container = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  `;

  const Fieldset = styled.fieldset`
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 10px;
  `;

  const Form = styled.form`
    display: flex;
    padding: 15px;
    gap: 15px;
    height: 350px;
    width: 525px;
    background: hsl(0deg 0% 100%);;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  `;
export default Ballot;