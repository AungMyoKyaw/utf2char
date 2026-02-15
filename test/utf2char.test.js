const fs = require('fs');
const chai = require('chai');
const should = chai.should();

const utf2char = require('../dist/utf2char');

describe('utf2char', () => {
  it('Return String Data', (done) => {
    const mystr = fs.readFileSync('test/sample.txt', 'utf8');
    const char = utf2char(mystr);
    char.should.be.a('string');
    char.should.be.equal('ကခဂဃငစဆဇဈဉတထဒဓနပဖဗဘမဠအ\n');
    done();
  });

  it('Create new File', (done) => {
    const mystr = fs.readFileSync('test/sample.txt', 'utf8');
    utf2char(mystr, 'test/sample.txt');
    const char = fs.readFileSync('test/sample.txt.new', 'utf8');
    char.should.be.equal('ကခဂဃငစဆဇဈဉတထဒဓနပဖဗဘမဠအ\n');
    done();
  });

  it('Throw TypeError for non-string input', (done) => {
    try {
      utf2char(123);
      done(new Error('Should have thrown TypeError'));
    } catch (err) {
      err.should.be.instanceOf(TypeError);
      err.message.should.be.equal('Input must be a string');
      done();
    }
  });

  it('Handle empty string', (done) => {
    const char = utf2char('');
    char.should.be.a('string');
    char.should.be.equal('');
    done();
  });

  it('Return string unchanged if no escape sequences', (done) => {
    const char = utf2char('Hello World');
    char.should.be.equal('Hello World');
    done();
  });

  it('Decode ASCII characters', (done) => {
    const char = utf2char('\\u0041\\u0042\\u0043');
    char.should.be.equal('ABC');
    done();
  });

  it('Decode Chinese characters', (done) => {
    const char = utf2char('\\u4e2d\\u6587');
    char.should.be.equal('中文');
    done();
  });
});
