import { useState, useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface DatasetFile {
  name: string;
  size: number;
  type: string;
  content: string;
}

export function DatasetUpload() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedFiles, setSelectedFiles] = useState<DatasetFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);

  const uploadMutation = useMutation({
    mutationFn: async (files: DatasetFile[]) => {
      return api.uploadDatasets(files);
    },
    onSuccess: (data) => {
      toast({
        title: "Dataset yüklendi",
        description: `${data.totalPairs} eğitim çifti başarıyla işlendi.`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/data-sources'] });
      setSelectedFiles([]);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    },
    onError: (error: any) => {
      toast({
        title: "Upload hatası",
        description: error.message || "Dosya yüklenirken bir hata oluştu.",
        variant: "destructive",
      });
    },
  });

  const trainMutation = useMutation({
    mutationFn: async () => {
      return api.startTraining();
    },
    onSuccess: () => {
      toast({
        title: "Eğitim başlatıldı",
        description: "Bot eğitimi başarıyla başlatıldı. İlerlemeyi takip edebilirsiniz.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/training'] });
    },
  });

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const processedFiles: DatasetFile[] = [];
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const extension = file.name.split('.').pop()?.toLowerCase();
      
      if (!['json', 'jsonl', 'txt', 'csv'].includes(extension || '')) {
        toast({
          title: "Geçersiz dosya formatı",
          description: `${file.name}: Sadece .json, .jsonl, .txt, .csv formatları destekleniyor.`,
          variant: "destructive",
        });
        continue;
      }

      try {
        const content = await readFileAsText(file);
        processedFiles.push({
          name: file.name,
          size: file.size,
          type: extension || 'txt',
          content: content,
        });
      } catch (error) {
        toast({
          title: "Dosya okuma hatası",
          description: `${file.name} okunamadı.`,
          variant: "destructive",
        });
      }
    }

    setSelectedFiles(prev => [...prev, ...processedFiles]);
  };

  const readFileAsText = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = (e) => reject(e);
      reader.readAsText(file, 'utf-8');
    });
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = () => {
    if (selectedFiles.length === 0) {
      toast({
        title: "Dosya seçin",
        description: "Yüklemek için en az bir dosya seçmelisiniz.",
        variant: "destructive",
      });
      return;
    }

    uploadMutation.mutate(selectedFiles);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'json':
      case 'jsonl':
        return 'fas fa-file-code text-blue-500';
      case 'csv':
        return 'fas fa-file-csv text-green-500';
      case 'txt':
        return 'fas fa-file-alt text-gray-500';
      default:
        return 'fas fa-file text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Dataset Yükle</h3>
          <p className="text-sm text-gray-600 mt-1">
            JSON, JSONL, TXT, CSV formatlarında eğitim verilerini yükleyin
          </p>
        </div>
        
        <div className="p-6">
          {/* File Input */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
            <i className="fas fa-cloud-upload text-4xl text-gray-400 mb-4"></i>
            <h4 className="text-lg font-medium text-gray-900 mb-2">
              Dosyaları sürükleyin veya seçin
            </h4>
            <p className="text-gray-500 mb-4">
              JSON, JSONL, TXT, CSV formatları destekleniyor
            </p>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".json,.jsonl,.txt,.csv"
              onChange={handleFileSelect}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-primary px-6 py-2 rounded-lg font-medium"
            >
              <i className="fas fa-folder-open mr-2"></i>
              Dosya Seç
            </button>
          </div>

          {/* Selected Files */}
          {selectedFiles.length > 0 && (
            <div className="mt-6">
              <h4 className="font-medium text-gray-900 mb-3">Seçili Dosyalar ({selectedFiles.length})</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {selectedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <i className={getFileIcon(file.type)}></i>
                      <div>
                        <div className="font-medium text-gray-900">{file.name}</div>
                        <div className="text-sm text-gray-500">{formatFileSize(file.size)} • {file.type.toUpperCase()}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upload Button */}
          {selectedFiles.length > 0 && (
            <div className="mt-6 flex items-center space-x-4">
              <button
                onClick={handleUpload}
                disabled={uploadMutation.isPending}
                className="btn-primary px-6 py-2 rounded-lg font-medium disabled:opacity-50"
              >
                <i className={`mr-2 ${uploadMutation.isPending ? 'fas fa-spinner animate-spin' : 'fas fa-upload'}`}></i>
                {uploadMutation.isPending ? 'Yükleniyor...' : 'Dataset Yükle'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Training Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Bot Eğitimi</h3>
          <p className="text-sm text-gray-600 mt-1">
            Yüklenen verilerle botu yüzlerce iterasyon eğitin
          </p>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Kapsamlı Eğitim</h4>
              <p className="text-sm text-gray-500 mt-1">
                Bot verilerden benzeri ama özgün cevaplar üretmeyi öğrenecek
              </p>
            </div>
            <button
              onClick={() => trainMutation.mutate()}
              disabled={trainMutation.isPending}
              className="btn-success px-6 py-2 rounded-lg font-medium disabled:opacity-50"
            >
              <i className={`mr-2 ${trainMutation.isPending ? 'fas fa-spinner animate-spin' : 'fas fa-play'}`}></i>
              {trainMutation.isPending ? 'Eğitim Başlatılıyor...' : 'Eğitimi Başlat'}
            </button>
          </div>

          {/* Training Features */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-primary-50 p-4 rounded-lg">
              <i className="fas fa-brain text-primary-600 text-xl mb-2"></i>
              <h5 className="font-medium text-primary-700">Kontekstüel Öğrenme</h5>
              <p className="text-sm text-primary-600 mt-1">Duygusal ve kavramsal analiz</p>
            </div>
            <div className="bg-success-50 p-4 rounded-lg">
              <i className="fas fa-sync-alt text-success-600 text-xl mb-2"></i>
              <h5 className="font-medium text-success-700">Yüzlerce İterasyon</h5>
              <p className="text-sm text-success-600 mt-1">Optimum performans için</p>
            </div>
            <div className="bg-warning-50 p-4 rounded-lg">
              <i className="fas fa-magic text-warning-600 text-xl mb-2"></i>
              <h5 className="font-medium text-warning-700">Özgün Cevaplar</h5>
              <p className="text-sm text-warning-600 mt-1">Kopyalamadan öğrenir</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dataset Format Examples */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Desteklenen Formatlar</h3>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* TXT Format */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                <i className="fas fa-file-alt text-gray-500 mr-2"></i>
                TXT Format
              </h4>
              <div className="bg-gray-50 p-3 rounded-lg text-sm font-mono">
                merhaba=Merhaba! Size nasıl yardımcı olabilirim?<br />
                naber=Bugün çok iyiyim, teşekkürler!<br />
                nasılsın=Harikayım, siz nasılsınız?
              </div>
            </div>

            {/* JSON Format */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                <i className="fas fa-file-code text-blue-500 mr-2"></i>
                JSON Format
              </h4>
              <div className="bg-gray-50 p-3 rounded-lg text-sm font-mono">
                {`[
  {
    "input": "merhaba",
    "output": "Merhaba! Hoş geldiniz!"
  },
  {
    "input": "naber",
    "output": "İyilik, sen nasılsın?"
  }
]`}
              </div>
            </div>

            {/* CSV Format */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                <i className="fas fa-file-csv text-green-500 mr-2"></i>
                CSV Format
              </h4>
              <div className="bg-gray-50 p-3 rounded-lg text-sm font-mono">
                input,output<br />
                "merhaba","Merhaba! Nasıl gidiyor?"<br />
                "naber","Süper! Sen ne yapıyorsun?"
              </div>
            </div>

            {/* JSONL Format */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">
                <i className="fas fa-file-code text-purple-500 mr-2"></i>
                JSONL Format
              </h4>
              <div className="bg-gray-50 p-3 rounded-lg text-sm font-mono">
                {`{"input": "merhaba", "output": "Selam!"}`}<br />
                {`{"input": "naber", "output": "İyi, sen?"}`}<br />
                {`{"input": "nasılsın", "output": "Fena değil!"}`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}