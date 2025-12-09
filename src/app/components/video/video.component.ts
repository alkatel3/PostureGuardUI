import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, input, OnChanges, OnDestroy, output, SimpleChanges, ViewChild } from '@angular/core';

@Component({
  selector: 'app-video',
  imports: [CommonModule],
  templateUrl: './video.component.html',
  styleUrl: './video.component.css'
})
export class VideoComponent implements  AfterViewInit, OnChanges, OnDestroy {
  showVideo = input(true)
  showCanvas = input(false)
  isCameraOn = input(false);
  framesPerSecond = input<number>(4);
  frameCaptured = output<string>();

  @ViewChild('video', { static: false }) videoRef!: ElementRef<HTMLVideoElement>;

  @ViewChild('canvas', { static: false }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private stream: MediaStream | null = null;
  private captureIntervalId: any = null;

  ngAfterViewInit(): void {
    if (this.isCameraOn()) {
      this.startCamera();
      this.startCapturing();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('isCameraOn' in changes && this.videoRef) {
      const current = changes['isCameraOn'].currentValue as boolean;
      if (current) {
        this.startCamera();
        this.startCapturing();
      } else {
        this.stopCapturing();
        this.stopCamera();
      }
    }
  }

  ngOnDestroy(): void {
    this.stopCapturing();
    this.stopCamera();
  }

  async startCamera(): Promise<void> {
    if (this.stream) {
      return;
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (this.videoRef?.nativeElement) {
        this.videoRef.nativeElement.srcObject = this.stream;
      }
    } catch (err) {
      console.error('Не вдалося отримати доступ до камери', err);
    }
  }

  stopCamera(): void {
    if (this.stream) {
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }

    if (this.videoRef?.nativeElement) {
      this.videoRef.nativeElement.srcObject = null;
    }
  }

   private startCapturing(): void {
    if (this.captureIntervalId) {
      return; // вже крутиться
    }

    // Напр., 1 кадр/сек. Можеш зробити 500мс чи 200мс
    this.captureIntervalId = setInterval(() => {
      this.captureFrame();
    }, 1000 / this.framesPerSecond() );
  }

  private stopCapturing(): void {
    if (this.captureIntervalId) {
      clearInterval(this.captureIntervalId);
      this.captureIntervalId = null;
    }
  }

  private captureFrame(): void {
    const video = this.videoRef?.nativeElement;
    const canvas = this.canvasRef?.nativeElement;

    if (!video || !canvas) {
      return;
    }

    if (!video.videoWidth || !video.videoHeight) {
      // Відео ще не готове (немає розмірів)
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.7); // 0.7 – компресія
    this.frameCaptured.emit(dataUrl);
  }
}
