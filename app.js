var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var useragent = require('useragent');
var app = express();



// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);



function _isAnySafari(ua) {
  return useragent.is(ua).safari || useragent.is(ua).mobile_safari;
}

function _isMaxAgeZero(cc) {
  return cc === 'max-age=0';
}

function _isBadSafari(req) {
  var ua = req.get('user-agent'),
      cc = req.get('cache-control');
  return _isAnySafari(ua) && _isMaxAgeZero(cc);
}

module.exports = function (req, res, next) {
  if (_isBadSafari(req)) {
    req.headers['cache-control'] = 'no-cache';
  }
  next();
};

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
