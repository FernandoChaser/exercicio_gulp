import gulp from 'gulp';
import sass from 'gulp-sass';
import dartSass from 'sass';
import uglify from 'gulp-uglify';
import imagemin from 'gulp-imagemin';
import rename from 'gulp-rename';

const gulpSass = sass(dartSass);

const paths = {
    sass: 'src/sass/**/*.scss',
    js: 'src/js-codes/**/*.js',
    images: 'src/images/**/*'
};

export function compileSass() {
    return gulp.src(paths.sass)
        .pipe(gulpSass({ outputStyle: 'compressed' }).on('error', gulpSass.logError))
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist/css'));
}

export function minifyJs() {
    return gulp.src(paths.js)
        .pipe(uglify())
        .pipe(rename({ suffix: '.min' }))
        .pipe(gulp.dest('dist/js'));
}

export function compressImages() {
    return gulp.src(paths.images)
        .pipe(imagemin())
        .pipe(gulp.dest('dist/images'));
}

export function watchFiles() {
    gulp.watch(paths.sass, compileSass);
    gulp.watch(paths.js, minifyJs);
    gulp.watch(paths.images, compressImages);
}

export default gulp.parallel(compileSass, minifyJs, compressImages);
